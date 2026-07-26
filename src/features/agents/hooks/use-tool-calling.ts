"use client"

import { useState, useCallback } from 'react'
import { executeTool } from '@/core/tools/tool-executor'
import type { AIToolCall } from '@/features/agents/types/ai'
import type { ToolResult } from '@/core/tools/tool-executor'

interface ToolCallEvent {
  toolCall: AIToolCall
  result: ToolResult
  timestamp: number
}

interface UseToolCallingReturn {
  toolHistory: ToolCallEvent[]
  isExecuting: boolean
  lastResult: ToolResult | null
  runTool: (toolCall: AIToolCall) => Promise<ToolResult>
  clearHistory: () => void
}

/**
 * useToolCalling — exposes the tool executor to UI components,
 * tracking history of all tool calls for display in the workspace.
 */
export function useToolCalling(): UseToolCallingReturn {
  const [toolHistory, setToolHistory] = useState<ToolCallEvent[]>([])
  const [isExecuting, setIsExecuting] = useState(false)
  const [lastResult, setLastResult] = useState<ToolResult | null>(null)

  const runTool = useCallback(async (toolCall: AIToolCall): Promise<ToolResult> => {
    setIsExecuting(true)
    try {
      const result = await executeTool(toolCall)
      const event: ToolCallEvent = {
        toolCall,
        result,
        timestamp: Date.now(),
      }
      setToolHistory((prev) => [...prev, event])
      setLastResult(result)
      return result
    } finally {
      setIsExecuting(false)
    }
  }, [])

  const clearHistory = useCallback(() => {
    setToolHistory([])
    setLastResult(null)
  }, [])

  return { toolHistory, isExecuting, lastResult, runTool, clearHistory }
}
