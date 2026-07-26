"use client"

import { useState, useCallback, useRef } from 'react'
import { aiService } from '@/core/ai/ai-service'
import type { AICompletionRequest, AICompletionChunk } from '../types/ai'

interface UseAIServiceState {
  isStreaming: boolean
  content: string
  error: string | null
}

interface UseAIServiceReturn extends UseAIServiceState {
  stream: (request: AICompletionRequest) => Promise<void>
  abort: () => void
  reset: () => void
  onChunk?: (chunk: AICompletionChunk) => void
}

/**
 * useAIService — client-side hook for streaming AI completions.
 *
 * Usage:
 *   const { stream, content, isStreaming } = useAIService()
 *   await stream({ messages: [{ role: 'user', content: 'Hello' }] })
 */
export function useAIService(callbacks?: {
  onChunk?: (chunk: AICompletionChunk) => void
  onComplete?: (content: string) => void
  onError?: (error: string) => void
}): UseAIServiceReturn {
  const [state, setState] = useState<UseAIServiceState>({
    isStreaming: false,
    content: '',
    error: null,
  })

  const abortRef = useRef(false)

  const stream = useCallback(
    async (request: AICompletionRequest) => {
      abortRef.current = false
      setState({ isStreaming: true, content: '', error: null })

      let fullContent = ''

      try {
        for await (const chunk of aiService.streamCompletion(request)) {
          if (abortRef.current) break

          if (chunk.type === 'text_delta' && chunk.delta) {
            fullContent += chunk.delta
            setState((prev) => ({ ...prev, content: fullContent }))
            callbacks?.onChunk?.(chunk)
          }

          if (chunk.type === 'error') {
            const errMsg = chunk.error ?? 'Unknown AI error'
            setState((prev) => ({ ...prev, error: errMsg, isStreaming: false }))
            callbacks?.onError?.(errMsg)
            return
          }

          if (chunk.type === 'done') {
            break
          }
        }

        setState((prev) => ({ ...prev, isStreaming: false }))
        callbacks?.onComplete?.(fullContent)
      } catch (err: any) {
        const msg = err?.message ?? 'Stream failed'
        setState((prev) => ({ ...prev, error: msg, isStreaming: false }))
        callbacks?.onError?.(msg)
      }
    },
    [callbacks]
  )

  const abort = useCallback(() => {
    abortRef.current = true
    setState((prev) => ({ ...prev, isStreaming: false }))
  }, [])

  const reset = useCallback(() => {
    abortRef.current = false
    setState({ isStreaming: false, content: '', error: null })
  }, [])

  return { ...state, stream, abort, reset }
}
