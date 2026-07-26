/**
 * AgentForge — Global TypeScript Type Definitions
 * These are project-wide types that don't belong to any specific feature.
 */

// ── Utility Types ──────────────────────────────────────────────────────────

/** Makes specific keys of T required */
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>

/** Makes specific keys of T optional */
export type PartialKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

/** Extracts the resolved type from a Promise */
export type Awaited<T> = T extends Promise<infer U> ? U : T

/** A value that can be null or undefined */
export type Nullable<T> = T | null | undefined

/** A record with string keys */
export type StringRecord<T = unknown> = Record<string, T>

/** Make all nested properties optional */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// ── API Types ──────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data: T
  error: null
  status: number
}

export interface ApiError {
  data: null
  error: {
    message: string
    code: string
    details?: unknown
  }
  status: number
}

export type ApiResult<T = unknown> = ApiResponse<T> | ApiError

// ── UI Types ───────────────────────────────────────────────────────────────

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Variant = 'default' | 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline'
export type ColorScheme = 'dark' | 'light' | 'system'
export type Status = 'idle' | 'loading' | 'success' | 'error'

// ── File System Types ──────────────────────────────────────────────────────

export type FileLanguage =
  | 'typescript'
  | 'javascript'
  | 'tsx'
  | 'jsx'
  | 'css'
  | 'html'
  | 'json'
  | 'markdown'
  | 'python'
  | 'rust'
  | 'go'
  | 'plaintext'

export interface FileNode {
  id: string
  name: string
  path: string
  type: 'file' | 'directory'
  language?: FileLanguage
  content?: string
  children?: FileNode[]
  createdAt: number
  updatedAt: number
}

// ── Project Types ──────────────────────────────────────────────────────────

export type ProjectStatus = 'active' | 'archived' | 'deleted'
export type ProjectFramework = 'nextjs' | 'react' | 'vue' | 'svelte' | 'vanilla' | 'other'

export interface Project {
  id: string
  name: string
  description: string
  framework: ProjectFramework
  status: ProjectStatus
  userId: string
  createdAt: string
  updatedAt: string
  deployedUrl?: string
  thumbnailUrl?: string
}

// ── User Types ─────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  createdAt: string
}
