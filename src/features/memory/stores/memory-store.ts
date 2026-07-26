import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface MemoryRule {
  id: string
  content: string
  isActive: boolean
}

interface MemoryStoreState {
  globalContext: string
  rules: MemoryRule[]
  
  setGlobalContext: (context: string) => void
  addRule: (content: string) => void
  updateRule: (id: string, content: string) => void
  toggleRule: (id: string) => void
  deleteRule: (id: string) => void
}

function generateId() {
  return `rule-${Math.random().toString(36).slice(2, 9)}`
}

export const useMemoryStore = create<MemoryStoreState>()(
  persist(
    (set) => ({
      globalContext: '',
      rules: [
        {
          id: generateId(),
          content: 'Use standard TypeScript with strict types (no `any`).',
          isActive: true,
        },
        {
          id: generateId(),
          content: 'Prefer functional React components with hooks.',
          isActive: true,
        },
        {
          id: generateId(),
          content: 'Style everything using Tailwind CSS utility classes.',
          isActive: true,
        },
        {
          id: generateId(),
          content: 'Use Lucide React for modern, consistent icons.',
          isActive: true,
        },
        {
          id: generateId(),
          content: 'Prioritize Visual Excellence: Use curated color palettes, glassmorphism, micro-animations, and clean typography. Avoid basic, generic UI.',
          isActive: true,
        },
      ],

      setGlobalContext: (context) => set({ globalContext: context }),

      addRule: (content) =>
        set((state) => ({
          rules: [...state.rules, { id: generateId(), content, isActive: true }],
        })),

      updateRule: (id, content) =>
        set((state) => ({
          rules: state.rules.map((rule) =>
            rule.id === id ? { ...rule, content } : rule
          ),
        })),

      toggleRule: (id) =>
        set((state) => ({
          rules: state.rules.map((rule) =>
            rule.id === id ? { ...rule, isActive: !rule.isActive } : rule
          ),
        })),

      deleteRule: (id) =>
        set((state) => ({
          rules: state.rules.filter((rule) => rule.id !== id),
        })),
    }),
    {
      name: 'agentforge-memory-store', // Unique key for localStorage
    }
  )
)
