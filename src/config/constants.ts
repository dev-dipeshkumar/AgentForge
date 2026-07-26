/**
 * AgentForge — App-Wide Constants
 * Never hardcode these values elsewhere.
 */

// ── App ────────────────────────────────────────────────────────────────────

export const APP_NAME = 'AgentForge'
export const APP_DESCRIPTION =
  'The next-generation AI Agentic Software Development Platform. Build, preview, and deploy — powered by AI.'
export const APP_URL = process.env['NEXT_PUBLIC_APP_URL'] ?? 'http://localhost:3000'

// ── Navigation ─────────────────────────────────────────────────────────────

export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  DASHBOARD: '/dashboard',
  WORKSPACE: (id: string) => `/workspace/${id}`,
  SETTINGS: '/settings',
  SETTINGS_ACCOUNT: '/settings/account',
  SETTINGS_EDITOR: '/settings/editor',
  SETTINGS_AI: '/settings/ai',
} as const

// ── Limits ─────────────────────────────────────────────────────────────────

export const LIMITS = {
  MAX_PROJECTS_FREE: 3,
  MAX_FILE_SIZE_MB: 10,
  MAX_CONTEXT_TOKENS: 128_000,
  MAX_CHAT_HISTORY: 100,
  DEBOUNCE_SAVE_MS: 800,
  DEBOUNCE_SEARCH_MS: 300,
  MAX_TERMINAL_LINES: 2_000,
} as const

// ── AI ─────────────────────────────────────────────────────────────────────

export const AI_MODELS = {
  DEFAULT: 'gpt-4o',
  FAST: 'gpt-4o-mini',
  CODE: 'gpt-4o',
} as const

// ── Storage Keys ───────────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  THEME: 'agentforge:theme',
  SIDEBAR_WIDTH: 'agentforge:sidebar-width',
  PANEL_SIZES: 'agentforge:panel-sizes',
  EDITOR_SETTINGS: 'agentforge:editor-settings',
  RECENT_PROJECTS: 'agentforge:recent-projects',
} as const
