import type { AgentRole } from '@/features/agents/types/ai'

export type ChatMessageRole = 'user' | 'agent' | 'system' | 'error'

export interface ChatAttachment {
  type: 'image' | 'file'
  name: string
  url: string
}

export interface ChatMessage {
  id: string
  role: ChatMessageRole
  content: string
  /** If sent by a specific agent */
  agentRole?: AgentRole
  agentName?: string
  /** ISO timestamp */
  createdAt: string
  /** True while streaming */
  isStreaming?: boolean
  attachments?: ChatAttachment[]
  /** Metadata — e.g. files generated count, tasks completed */
  meta?: Record<string, unknown>
}

export interface ChatSession {
  id: string
  projectId: string
  messages: ChatMessage[]
  createdAt: string
}
