import type { AgentConfig } from './types/ai'
import {
  PLANNER_SYSTEM_PROMPT,
  ARCHITECT_SYSTEM_PROMPT,
  CODER_SYSTEM_PROMPT,
  REVIEWER_SYSTEM_PROMPT,
  DEPLOYER_SYSTEM_PROMPT,
} from './prompts/system-prompts'
import { CODER_TOOLS, REVIEWER_TOOLS, PLANNER_TOOLS } from '@/core/tools/tool-definitions'

/**
 * Central registry of all agents in the AgentForge pipeline.
 * Each agent has a fixed role, persona, model preference, and temperature.
 */
export const AGENT_REGISTRY: Record<string, AgentConfig> = {
  planner: {
    role: 'planner',
    name: 'Nova',
    description: 'Breaks down requirements into a structured development plan.',
    systemPrompt: PLANNER_SYSTEM_PROMPT,
    model: 'gpt-4o',
    temperature: 0.3,
    tools: PLANNER_TOOLS,
  },
  architect: {
    role: 'architect',
    name: 'Athena',
    description: 'Designs the file architecture and project structure.',
    systemPrompt: ARCHITECT_SYSTEM_PROMPT,
    model: 'gpt-4o',
    temperature: 0.2,
  },
  coder: {
    role: 'coder',
    name: 'Forge',
    description: 'Writes complete, production-ready code for each file.',
    systemPrompt: CODER_SYSTEM_PROMPT,
    model: 'claude-sonnet-4-5',
    temperature: 0.4,
    tools: CODER_TOOLS,
  },
  reviewer: {
    role: 'reviewer',
    name: 'Aegis',
    description: 'Reviews generated code for bugs, security, and quality.',
    systemPrompt: REVIEWER_SYSTEM_PROMPT,
    model: 'gpt-4o',
    temperature: 0.1,
    tools: REVIEWER_TOOLS,
  },
  deployer: {
    role: 'deployer',
    name: 'Rocket',
    description: 'Prepares production build configs and deployment pipelines.',
    systemPrompt: DEPLOYER_SYSTEM_PROMPT,
    model: 'gpt-4o-mini',
    temperature: 0.2,
  },
}

export function getAgent(role: string): AgentConfig {
  const agent = AGENT_REGISTRY[role]
  if (!agent) throw new Error(`Agent "${role}" not found in registry`)
  return agent
}
