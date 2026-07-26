"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"
import { modalEntrance } from "@/shared/animations"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  // Global ⌘K shortcut
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        onOpenChange(true)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onOpenChange])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
          onClick={() => onOpenChange(false)}
        >
          {/* Backdrop (Level 3 Glass overlay) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-bg-overlay backdrop-glass"
          />

          {/* Modal Content (Level 4 Elevation) */}
          <motion.div
            variants={modalEntrance}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-2xl rounded-2xl border border-border-default bg-bg-elevated shadow-level-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 p-4 border-b border-border-default bg-bg-surface">
              <Search className="h-5 w-5 shrink-0 text-brand-primary" />
              <input
                autoFocus
                type="text"
                placeholder="Search workspaces, files, or commands..."
                className="flex-1 bg-transparent text-h3 text-text-primary placeholder:text-text-tertiary focus:outline-none"
                onKeyDown={(e) => e.key === "Escape" && onOpenChange(false)}
              />
              <kbd className="shrink-0 inline-flex h-6 items-center rounded border border-border-strong bg-bg-base px-2 font-mono text-small text-text-secondary shadow-level-1">
                ESC
              </kbd>
            </div>
            
            <div className="p-4 py-12 flex flex-col items-center justify-center gap-4 text-text-secondary">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-surface border border-border-subtle shadow-level-1">
                <Search className="h-5 w-5 text-text-tertiary" />
              </div>
              <p className="text-body font-medium">Start typing to search across your workspaces...</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
