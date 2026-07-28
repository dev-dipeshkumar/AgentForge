"use client"

import * as React from "react"
import { X, FileText } from "lucide-react"
import { useFileStore } from "@/features/workspace/stores/file-store"
import { cn } from "@/shared/utils/cn"

export function EditorTabs() {
  const nodes = useFileStore((s) => s.nodes)
  const selectedFileId = useFileStore((s) => s.selectedFileId)
  const selectFile = useFileStore((s) => s.selectFile)

  // Track open tabs in local state — files that have been selected
  const [openTabIds, setOpenTabIds] = React.useState<string[]>([])

  // When a new file is selected, add it to open tabs
  React.useEffect(() => {
    if (selectedFileId && !openTabIds.includes(selectedFileId)) {
      setOpenTabIds((prev) => [...prev, selectedFileId])
    }
  }, [selectedFileId, openTabIds])

  // Prune tabs whose backing nodes no longer exist (deleted files / folders).
  React.useEffect(() => {
    setOpenTabIds((prev) => {
      const next = prev.filter((id) => nodes[id]?.type === 'file')
      return next.length === prev.length ? prev : next
    })
  }, [nodes])

  const closeTab = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    setOpenTabIds((prev) => prev.filter((t) => t !== id))
    if (selectedFileId === id) {
      // Select the previous tab or null
      const idx = openTabIds.indexOf(id)
      const nextId = openTabIds[idx - 1] ?? openTabIds[idx + 1] ?? null
      selectFile(nextId)
    }
  }

  if (openTabIds.length === 0) return null

  return (
    <div className="flex h-9 items-end overflow-x-auto border-b border-border-default bg-bg-surface scrollbar-none">
      {openTabIds.map((id) => {
        const node = nodes[id]
        if (!node) return null
        const isActive = id === selectedFileId

        return (
          <button
            key={id}
            onClick={() => selectFile(id)}
            className={cn(
              "group flex h-full items-center gap-2 border-r border-border-default px-4 text-caption transition-colors whitespace-nowrap",
              isActive
                ? "bg-bg-elevated text-text-primary border-t-2 border-t-brand-primary"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated/60"
            )}
          >
            <FileText className="h-3 w-3 flex-shrink-0" />
            <span>{node.name}</span>
            <span
              role="button"
              onClick={(e) => closeTab(e, id)}
              className={cn(
                "ml-1 rounded flex items-center justify-center h-4 w-4 transition-colors",
                isActive
                  ? "opacity-60 hover:opacity-100 hover:bg-bg-glass"
                  : "opacity-0 group-hover:opacity-60 hover:!opacity-100 hover:bg-bg-glass"
              )}
            >
              <X className="h-2.5 w-2.5" />
            </span>
          </button>
        )
      })}
    </div>
  )
}
