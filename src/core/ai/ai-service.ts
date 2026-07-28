/**
 * AgentForge AI Service
 *
 * Provider-agnostic streaming AI service. Defaults to Puter.js which provides
 * free access to GPT-4o and Claude models without requiring API keys.
 *
 * Usage:
 *   const stream = await aiService.streamCompletion({ messages, model: 'gpt-4o' })
 *   for await (const chunk of stream) { ... }
 */

import type {
  AICompletionRequest,
  AICompletionChunk,
  AICompletionResponse,
  AIMessage,
} from '@/features/agents/types/ai'

// ── Puter.js provider ─────────────────────────────────────────────────────────

async function* streamPuter(
  request: AICompletionRequest
): AsyncGenerator<AICompletionChunk> {
  // Puter.js is loaded as a browser global via <script> in layout.tsx
  // We access it through the window object to avoid server-side issues
  if (typeof window === 'undefined') {
    throw new Error('Puter.js is only available in browser environments')
  }

  const puter = (window as any).puter
  if (!puter) {
    throw new Error('Puter.js not loaded. Add <script src="https://js.puter.com/v2/"> to your layout.')
  }

  const model = request.model ?? 'gpt-4o'
  const messages = request.messages.map((m) => ({
    role: m.role,
    content: m.content,
  }))

  try {
    const response = await puter.ai.chat(messages, {
      model,
      stream: true,
    })

    for await (const part of response) {
      if (part?.text) {
        yield { type: 'text_delta', delta: part.text }
      }
    }

    yield { type: 'done' }
  } catch (err: any) {
    yield { type: 'error', error: err?.message ?? 'Puter.js stream failed' }
  }
}

// ── Server-side provider (via our own API route) ──────────────────────────────

async function* streamViaAPI(
  request: AICompletionRequest
): AsyncGenerator<AICompletionChunk> {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const error = await response.text()
    yield { type: 'error', error: `API error ${response.status}: ${error}` }
    return
  }

  if (!response.body) {
    yield { type: 'error', error: 'No response body from API' }
    return
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  let doneYielded = false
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
        if (data === '[DONE]') {
          doneYielded = true
          yield { type: 'done' }
          return
        }

        try {
          const chunk = JSON.parse(data) as AICompletionChunk
          yield chunk
        } catch {
          // Malformed SSE chunk, skip
        }
      }
    }
  } finally {
    try { reader.releaseLock() } catch { /* noop */ }
    // Ensure downstream consumers always receive a terminal signal even if
    // the upstream closed without sending an explicit [DONE].
    if (!doneYielded) yield { type: 'done' }
  }
}

// ── Public Service API ────────────────────────────────────────────────────────

export const aiService = {
  /**
   * Stream a completion from the configured provider.
   * Defaults to Puter.js (browser-side, no API key).
   * Falls back to the server API route for OpenAI/Anthropic/Google.
   */
  async *streamCompletion(
    request: AICompletionRequest
  ): AsyncGenerator<AICompletionChunk> {
    const provider = request.provider ?? 'puter'

    if (provider === 'puter') {
      yield* streamPuter(request)
    } else {
      // Map the legacy 'gemini' enum onto the server-side 'google' provider.
      const serverRequest = provider === 'gemini'
        ? { ...request, provider: 'google' as const }
        : request
      yield* streamViaAPI(serverRequest)
    }
  },

  /**
   * Collect a full non-streaming response from a completion.
   */
  async complete(request: AICompletionRequest): Promise<AICompletionResponse> {
    let content = ''
    for await (const chunk of this.streamCompletion({ ...request, stream: true })) {
      if (chunk.type === 'text_delta' && chunk.delta) {
        content += chunk.delta
      }
      if (chunk.type === 'error') {
        throw new Error(chunk.error)
      }
    }
    return {
      content,
      model: request.model ?? 'gpt-4o',
    }
  },

  /**
   * Build a system + user message pair (convenience helper).
   */
  buildMessages(systemPrompt: string, userMessage: string): AIMessage[] {
    return [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ]
  },
}
