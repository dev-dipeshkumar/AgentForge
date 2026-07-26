import { create } from 'zustand'
import type { ChatMessage } from '../types/chat'

interface ChatStoreState {
  messages: ChatMessage[]
  isTyping: boolean

  addMessage: (msg: ChatMessage) => void
  appendToLastMessage: (delta: string) => void
  finalizeLastMessage: () => void
  setIsTyping: (val: boolean) => void
  clearMessages: () => void
  removeMessage: (id: string) => void
}

export const useChatStore = create<ChatStoreState>((set) => ({
  messages: [],
  isTyping: false,

  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),

  appendToLastMessage: (delta) =>
    set((state) => {
      const messages = [...state.messages]
      const last = messages[messages.length - 1]
      if (last && last.isStreaming) {
        messages[messages.length - 1] = { ...last, content: last.content + delta }
      }
      return { messages }
    }),

  finalizeLastMessage: () =>
    set((state) => {
      const messages = [...state.messages]
      const last = messages[messages.length - 1]
      if (last) {
        messages[messages.length - 1] = { ...last, isStreaming: false }
      }
      return { messages }
    }),

  setIsTyping: (isTyping) => set({ isTyping }),

  clearMessages: () => set({ messages: [] }),

  removeMessage: (id) =>
    set((state) => ({
      messages: state.messages.filter((m) => m.id !== id),
    })),
}))
