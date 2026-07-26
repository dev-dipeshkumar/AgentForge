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
  const body = (await req.json()) as AICompletionRequest
  const { messages, model, provider = 'openai', temperature = 0.7, maxTokens = 8192 } = body

  // ── Validate ─────────────────────────────────────────────────────────────
  if (!messages || messages.length === 0) {
    return NextResponse.json({ error: 'messages is required' }, { status: 400 })
  }

  // ── Create SSE stream ─────────────────────────────────────────────────────
  const encoder = new TextEncoder()

  const send = (chunk: AICompletionChunk): Uint8Array =>
    encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`)

  const stream = new ReadableStream({
    async start(controller) {
      try {
        if (provider === 'openai') {
          await streamOpenAI({ messages, model, temperature, maxTokens, controller, send })
        } else if (provider === 'anthropic') {
          await streamAnthropic({ messages, model, temperature, maxTokens, controller, send })
        } else if (provider === 'google') {
          await streamGoogle({ messages, model, temperature, maxTokens, controller, send })
        } else {
          controller.enqueue(
            send({ type: 'error', error: `Unsupported server provider: ${provider}` })
          )
        }
      } catch (err: any) {
        controller.enqueue(send({ type: 'error', error: err?.message ?? 'Stream failed' }))
      } finally {
        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      }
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

  const reader = res.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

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

      const parsed = JSON.parse(data)
      const delta = parsed?.choices?.[0]?.delta?.content
      if (delta) {
        controller.enqueue(send({ type: 'text_delta', delta }))
      }
    }
  }
}

// ── Anthropic streaming ───────────────────────────────────────────────────────

async function streamAnthropic({ messages, model, temperature, maxTokens, controller, send }: any) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set')

  // Separate system prompt from conversation messages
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
      model: model ?? 'claude-sonnet-4-5',
      system: systemMsg?.content ?? '',
      messages: chatMessages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  })

  const reader = res.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = JSON.parse(line.slice(6))
      if (data.type === 'content_block_delta') {
        const delta = data?.delta?.text
        if (delta) controller.enqueue(send({ type: 'text_delta', delta }))
      }
    }
  }
}

// ── Google Gemini streaming ───────────────────────────────────────────────────

async function streamGoogle({ messages, model, temperature, maxTokens, controller, send }: any) {
  const apiKey = process.env.GOOGLE_AI_API_KEY
  if (!apiKey) throw new Error('GOOGLE_AI_API_KEY is not set')

  // Convert to Gemini format
  const contents = messages
    .filter((m: any) => m.role !== 'system')
    .map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

  const systemInstruction = messages.find((m: any) => m.role === 'system')

  const modelId = (model ?? 'gemini-2.5-pro').replace('google/', '')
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

  const reader = res.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = JSON.parse(line.slice(6))
      const delta = data?.candidates?.[0]?.content?.parts?.[0]?.text
      if (delta) controller.enqueue(send({ type: 'text_delta', delta }))
    }
  }
}
