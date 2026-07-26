import { z } from 'zod'

/**
 * AgentForge — Environment Variable Schema
 *
 * All environment variables must be declared and validated here.
 * This file throws at startup if any required variable is missing or malformed.
 *
 * Rules:
 * - NEXT_PUBLIC_* variables are exposed to the browser
 * - All others are server-only
 * - Never import server-only vars in client components
 */

// ── Schema ─────────────────────────────────────────────────────────────────

const envSchema = z.object({
  // ── App ────────────────────────────────────────────────────
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_APP_NAME: z.string().default('AgentForge'),

  // ── Supabase ──────────────────────────────────────────────
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

  // ── Puter.js ──────────────────────────────────────────────
  NEXT_PUBLIC_PUTER_APP_ID: z.string().optional(),

  // ── Vercel ────────────────────────────────────────────────
  VERCEL_TOKEN: z.string().optional(),
  VERCEL_TEAM_ID: z.string().optional(),
})

// ── Validation ─────────────────────────────────────────────────────────────

function validateEnv() {
  const result = envSchema.safeParse(process.env)

  if (!result.success) {
    const formatted = result.error.format()
    console.error('❌ Invalid environment variables:')
    console.error(JSON.stringify(formatted, null, 2))
    throw new Error('Invalid environment variables. Check the console for details.')
  }

  return result.data
}

// ── Export ─────────────────────────────────────────────────────────────────

/**
 * Validated, typed environment variables.
 * Import this instead of `process.env` anywhere in the app.
 *
 * @example
 * import { env } from '@/config/env'
 * const url = env.NEXT_PUBLIC_APP_URL
 */
export const env = validateEnv()

export type Env = z.infer<typeof envSchema>
