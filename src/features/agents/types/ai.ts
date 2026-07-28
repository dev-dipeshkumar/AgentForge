// ── Provider & Model Registry ────────────────────────────────────────────────

// 'gemini' is accepted as a legacy alias for 'google' and is normalized at the
// transport boundary in ai-service.ts.
export type AIProvider = 'puter' | 'openai' | 'anthropic' | 'google' | 'gemini'

export interface AIModel {
  id: string
  name: string
  provider: AIProvider
  /** Context window in tokens */
  contextWindow: number
  /** Supports streaming */
  streaming: boolean
  /** Supports vision/image input */
  vision: boolean
}

// ── Message Schema ────────────────────────────────────────────────────────────

export type MessageRole = 'system' | 'user' | 'assistant' | 'tool'

export interface AIMessage {
  role: MessageRole
  content: string
  /** Used for tool call results */
  toolCallId?: string
  name?: string
}

// ── Tool Calling ─────────────────────────────────────────────────────────────

export interface AITool {
  name: string
  description: string
  parameters: Record<string, unknown> // JSON Schema object
}

export interface AIToolCall {
  id: string
  name: string
  arguments: Record<string, unknown>
}

// ── Request / Response ────────────────────────────────────────────────────────

export interface AICompletionRequest {
  messages: AIMessage[]
  model?: string
  provider?: AIProvider
  temperature?: number
  maxTokens?: number
  stream?: boolean
  tools?: AITool[]
}

export interface AICompletionChunk {
  type: 'text_delta' | 'tool_call' | 'error' | 'done'
  delta?: string
  toolCall?: AIToolCall
  error?: string
}

export interface AICompletionResponse {
  content: string
  model: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

// ── Agent Roles ───────────────────────────────────────────────────────────────

export type AgentRole = 'planner' | 'architect' | 'coder' | 'reviewer' | 'deployer'

export interface AgentConfig {
  role: AgentRole
  name: string
  description: string
  systemPrompt: string
  model: string
  temperature: number
  tools?: AITool[]
}
