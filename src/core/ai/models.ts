import type { AIModel } from '@/features/agents/types/ai'

/**
 * Central model registry for AgentForge.
 * Add new models here to make them available across the entire app.
 */
export const AI_MODELS: AIModel[] = [
  // ── Puter.js (free, no API key required) ──────────────────────────────────
  {
    id: 'gpt-4o',
    name: 'GPT-4o (via Puter)',
    provider: 'puter',
    contextWindow: 128_000,
    streaming: true,
    vision: true,
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini (via Puter)',
    provider: 'puter',
    contextWindow: 128_000,
    streaming: true,
    vision: true,
  },
  {
    id: 'claude-sonnet-4-5',
    name: 'Claude Sonnet 4.5 (via Puter)',
    provider: 'puter',
    contextWindow: 200_000,
    streaming: true,
    vision: true,
  },
  {
    id: 'claude-opus-4-5',
    name: 'Claude Opus 4.5 (via Puter)',
    provider: 'puter',
    contextWindow: 200_000,
    streaming: true,
    vision: true,
  },
  // ── OpenAI (direct) ───────────────────────────────────────────────────────
  {
    id: 'openai/gpt-4o',
    name: 'GPT-4o',
    provider: 'openai',
    contextWindow: 128_000,
    streaming: true,
    vision: true,
  },
  {
    id: 'openai/gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'openai',
    contextWindow: 128_000,
    streaming: true,
    vision: true,
  },
  // ── Anthropic (direct) ────────────────────────────────────────────────────
  {
    id: 'anthropic/claude-sonnet-4-5',
    name: 'Claude Sonnet 4.5',
    provider: 'anthropic',
    contextWindow: 200_000,
    streaming: true,
    vision: true,
  },
  // ── Google Gemini (direct) ────────────────────────────────────────────────
  {
    id: 'google/gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'google',
    contextWindow: 1_000_000,
    streaming: true,
    vision: true,
  },
]

/** Default model used across all agents */
export const DEFAULT_MODEL_ID = 'gpt-4o'

/** Look up a model by its ID */
export function getModel(id: string): AIModel | undefined {
  return AI_MODELS.find((m) => m.id === id)
}

/** All models available from a given provider */
export function getModelsByProvider(provider: AIModel['provider']): AIModel[] {
  return AI_MODELS.filter((m) => m.provider === provider)
}
