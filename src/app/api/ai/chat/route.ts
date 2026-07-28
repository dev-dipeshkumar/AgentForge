import { NextRequest, NextResponse } from 'next/server'
import type { AICompletionRequest, AICompletionChunk } from '@/features/agents/types/ai'

/**
 * POST /api/ai/chat
 *
 * Server-side streaming AI completion endpoint.
 * Supports OpenAI, Anthropic, and Google Gemini providers.
 * For Puter.js, the client calls puter.ai.chat() directly (browser-only).
 *
 * Returns a Server-Sent Events (SSE) stream of AICompletionChunk objects.
 */
export async function POST(req: NextRequest) {
  let body: AICompletionRequest
  try {
    body = (await req.json()) as AICompletionRequest
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { messages, model, provider = 'openai', temperature = 0.7, maxTokens = 8192 } = body

  if (!messages || messages.length === 0) {
    return NextResponse.json({ error: 'messages is required' }, { status: 400 })
  }

  const encoder = new TextEncoder()

  const send = (chunk: AICompletionChunk): Uint8Array =>
    encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`)

  const stream = new ReadableStream({
    async start(controller) {
      let aborted = false
      const onAbort = () => {
        aborted = true
        try {
          controller.close()
        } catch { /* already closed */ }
      }
      if (req.signal.aborted) {
        onAbort()
        return
      }
      req.signal.addEventListener('abort', onAbort)

      try {
        if (aborted) return
        if (provider === 'openai') {
          await streamOpenAI({ messages, model, temperature, maxTokens, controller, send })
        } else if (provider === 'anthropic') {
          await streamAnthropic({ messages, model, temperature, maxTokens, controller, send })
        } else if (provider === 'google' || provider === 'gemini') {
          // Accept both 'google' (canonical) and 'gemini' (legacy client enum).
          await streamGoogle({ messages, model, temperature, maxTokens, controller, send })
        } else {
          controller.enqueue(
            send({ type: 'error', error: `Unsupported server provider: ${provider}` })
          )
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Stream failed'
        controller.enqueue(send({ type: 'error', error: message }))
      } finally {
        req.signal.removeEventListener('abort', onAbort)
        if (!aborted) {
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        }
      }
    },
    cancel() {
      // Client disconnected; nothing else to do — upstream fetches use req.signal.
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}

// ── OpenAI streaming ──────────────────────────────────────────────────────────

async function streamOpenAI({ messages, model, temperature, maxTokens, controller, send }: any) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set')

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model ?? 'gpt-4o',
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    throw new Error(`OpenAI ${res.status}: ${errText || res.statusText}`)
  }
  if (!res.body) throw new Error('OpenAI returned no body')

  await readSSE(res.body, controller, send, (data) => {
    try {
      const parsed = JSON.parse(data)
      const delta = parsed?.choices?.[0]?.delta?.content
      if (delta) {
        controller.enqueue(send({ type: 'text_delta', delta }))
      }
    } catch {
      // Skip malformed lines instead of killing the whole stream.
    }
  })
}

// ── Anthropic streaming ───────────────────────────────────────────────────────

async function streamAnthropic({ messages, model, temperature, maxTokens, controller, send }: any) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set')

  const systemMsg = messages.find((m: any) => m.role === 'system')
  const chatMessages = messages.filter((m: any) => m.role !== 'system')

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model ?? 'claude-3-5-sonnet-latest',
      system: systemMsg?.content ?? '',
      messages: chatMessages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    throw new Error(`Anthropic ${res.status}: ${errText || res.statusText}`)
  }
  if (!res.body) throw new Error('Anthropic returned no body')

  await readSSE(res.body, controller, send, (data) => {
    try {
      const parsed = JSON.parse(data)
      if (parsed.type === 'content_block_delta') {
        const delta = parsed?.delta?.text
        if (delta) controller.enqueue(send({ type: 'text_delta', delta }))
      }
    } catch {
      // Skip malformed lines.
    }
  })
}

// ── Google Gemini streaming ───────────────────────────────────────────────────

async function streamGoogle({ messages, model, temperature, maxTokens, controller, send }: any) {
  const apiKey = process.env.GOOGLE_AI_API_KEY
  if (!apiKey) throw new Error('GOOGLE_AI_API_KEY is not set')

  const contents = messages
    .filter((m: any) => m.role !== 'system')
    .map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

  const systemInstruction = messages.find((m: any) => m.role === 'system')

  const modelId = (model ?? 'gemini-2.5-pro').replace(/^(google|gemini)\//, '')
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:streamGenerateContent?key=${apiKey}&alt=sse`

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      ...(systemInstruction && {
        systemInstruction: { parts: [{ text: systemInstruction.content }] },
      }),
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    throw new Error(`Gemini ${res.status}: ${errText || res.statusText}`)
  }
  if (!res.body) throw new Error('Gemini returned no body')

  await readSSE(res.body, controller, send, (data) => {
    try {
      const parsed = JSON.parse(data)
      const delta = parsed?.candidates?.[0]?.content?.parts?.[0]?.text
      if (delta) controller.enqueue(send({ type: 'text_delta', delta }))
    } catch {
      // Skip malformed lines.
    }
  })
}

// ── Shared SSE reader ─────────────────────────────────────────────────────────

async function readSSE(
  body: ReadableStream<Uint8Array>,
  controller: ReadableStreamDefaultController<Uint8Array>,
  _send: (chunk: AICompletionChunk) => Uint8Array,
  onData: (data: string) => void
) {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6)
        if (data === '[DONE]') return
        onData(data)
      }
    }
  } finally {
    try { reader.releaseLock() } catch { /* noop */ }
  }
}
