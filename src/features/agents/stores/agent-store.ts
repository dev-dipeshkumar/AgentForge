import { create } from 'zustand'
import type { AgentRole, AIMessage } from '../types/ai'

// ── Pipeline Types ────────────────────────────────────────────────────────────

export type PipelineStatus =
  | 'idle'
  | 'planning'
  | 'architecting'
  | 'coding'
  | 'reviewing'
  | 'deploying'
  | 'done'
  | 'error'

export interface AgentTask {
  id: string
  title: string
  description: string
  complexity: number
  status: 'pending' | 'in_progress' | 'done' | 'failed'
  output?: string
}

export interface AgentRun {
  role: AgentRole
  name: string
  status: 'idle' | 'streaming' | 'done' | 'error'
  /** Accumulated streamed output from this agent */
  output: string
  /** Parsed structured output (after JSON extraction) */
  parsedOutput?: unknown
  startedAt?: number
  completedAt?: number
  error?: string
}

export interface GeneratedFile {
  path: string
  content: string
}

// ── Store State ───────────────────────────────────────────────────────────────

interface AgentStoreState {
  pipelineStatus: PipelineStatus
  userPrompt: string
  conversationHistory: AIMessage[]

  // Per-agent run state
  agents: Record<AgentRole, AgentRun>

  // Output artefacts
  plan: unknown | null
  architecture: unknown | null
  generatedFiles: GeneratedFile[]
  reviewResult: unknown | null
  tasks: AgentTask[]

  // Actions
  setUserPrompt: (prompt: string) => void
  startPipeline: (prompt: string) => void
  setAgentStatus: (role: AgentRole, status: AgentRun['status']) => void
  appendAgentOutput: (role: AgentRole, delta: string) => void
  setAgentParsedOutput: (role: AgentRole, output: unknown) => void
  setAgentError: (role: AgentRole, error: string) => void
  setPipelineStatus: (status: PipelineStatus) => void
  setPlan: (plan: unknown) => void
  setArchitecture: (arch: unknown) => void
  addGeneratedFile: (file: GeneratedFile) => void
  setGeneratedFiles: (files: GeneratedFile[]) => void
  setReviewResult: (result: unknown) => void
  setTasks: (tasks: AgentTask[]) => void
  updateTask: (id: string, patch: Partial<AgentTask>) => void
  addMessage: (msg: AIMessage) => void
  reset: () => void
}

// ── Default Agent Run ─────────────────────────────────────────────────────────

function defaultRun(role: AgentRole, name: string): AgentRun {
  return { role, name, status: 'idle', output: '' }
}

const initialAgents: Record<AgentRole, AgentRun> = {
  planner:   defaultRun('planner',   'Nova'),
  architect: defaultRun('architect', 'Athena'),
  coder:     defaultRun('coder',     'Forge'),
  reviewer:  defaultRun('reviewer',  'Aegis'),
  deployer:  defaultRun('deployer',  'Rocket'),
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useAgentStore = create<AgentStoreState>((set) => ({
  pipelineStatus: 'idle',
  userPrompt: '',
  conversationHistory: [],
  agents: initialAgents,
  plan: null,
  architecture: null,
  generatedFiles: [],
  reviewResult: null,
  tasks: [],

  setUserPrompt: (prompt) => set({ userPrompt: prompt }),

  startPipeline: (prompt) =>
    set({
      pipelineStatus: 'planning',
      userPrompt: prompt,
      agents: initialAgents,
      plan: null,
      architecture: null,
      generatedFiles: [],
      reviewResult: null,
      tasks: [],
      conversationHistory: [],
    }),

  setAgentStatus: (role, status) =>
    set((state) => ({
      agents: {
        ...state.agents,
        [role]: {
          ...state.agents[role],
          status,
          ...(status === 'streaming' ? { startedAt: Date.now() } : {}),
          ...(status === 'done' || status === 'error' ? { completedAt: Date.now() } : {}),
        },
      },
    })),

  appendAgentOutput: (role, delta) =>
    set((state) => ({
      agents: {
        ...state.agents,
        [role]: {
          ...state.agents[role],
          output: state.agents[role].output + delta,
        },
      },
    })),

  setAgentParsedOutput: (role, output) =>
    set((state) => ({
      agents: {
        ...state.agents,
        [role]: { ...state.agents[role], parsedOutput: output },
      },
    })),

  setAgentError: (role, error) =>
    set((state) => ({
      agents: {
        ...state.agents,
        [role]: { ...state.agents[role], status: 'error', error },
      },
    })),

  setPipelineStatus: (status) => set({ pipelineStatus: status }),

  setPlan: (plan) => set({ plan }),
  setArchitecture: (architecture) => set({ architecture }),
  setReviewResult: (reviewResult) => set({ reviewResult }),

  addGeneratedFile: (file) =>
    set((state) => ({
      generatedFiles: [...state.generatedFiles, file],
    })),

  setGeneratedFiles: (files) => set({ generatedFiles: files }),

  setTasks: (tasks) => set({ tasks }),

  updateTask: (id, patch) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    })),

  addMessage: (msg) =>
    set((state) => ({
      conversationHistory: [...state.conversationHistory, msg],
    })),

  reset: () =>
    set({
      pipelineStatus: 'idle',
      userPrompt: '',
      conversationHistory: [],
      agents: initialAgents,
      plan: null,
      architecture: null,
      generatedFiles: [],
      reviewResult: null,
      tasks: [],
    }),
}))
