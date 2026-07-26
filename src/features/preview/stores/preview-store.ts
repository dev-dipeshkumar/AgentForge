import { create } from 'zustand'

interface PreviewStoreState {
  previewUrl: string | null
  setPreviewUrl: (url: string | null) => void
}

export const usePreviewStore = create<PreviewStoreState>((set) => ({
  previewUrl: null,
  setPreviewUrl: (url) => set({ previewUrl: url }),
}))
