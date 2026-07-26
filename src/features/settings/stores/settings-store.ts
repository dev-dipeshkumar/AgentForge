import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
  // Modal state
  isModalOpen: boolean
  setModalOpen: (isOpen: boolean) => void

  // API Keys
  openaiKey: string
  anthropicKey: string
  geminiKey: string
  setOpenaiKey: (key: string) => void
  setAnthropicKey: (key: string) => void
  setGeminiKey: (key: string) => void

  // Preferences
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void

  defaultProvider: 'puter' | 'openai' | 'anthropic' | 'gemini'
  setDefaultProvider: (provider: 'puter' | 'openai' | 'anthropic' | 'gemini') => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      isModalOpen: false,
      setModalOpen: (isOpen) => set({ isModalOpen: isOpen }),

      openaiKey: '',
      anthropicKey: '',
      geminiKey: '',
      setOpenaiKey: (key) => set({ openaiKey: key }),
      setAnthropicKey: (key) => set({ anthropicKey: key }),
      setGeminiKey: (key) => set({ geminiKey: key }),

      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      defaultProvider: 'puter',
      setDefaultProvider: (provider) => set({ defaultProvider: provider }),
    }),
    {
      name: 'agentforge-settings',
      // Don't persist modal state
      partialize: (state) => ({
        openaiKey: state.openaiKey,
        anthropicKey: state.anthropicKey,
        geminiKey: state.geminiKey,
        theme: state.theme,
        defaultProvider: state.defaultProvider,
      }),
    }
  )
)
