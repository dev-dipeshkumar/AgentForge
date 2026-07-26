"use client"

import * as React from "react"
import { SendHorizonal, Square, Sparkles } from "lucide-react"
import { cn } from "@/shared/utils/cn"

interface ChatInputProps {
  onSubmit: (value: string) => void
  onStop?: () => void
  isRunning?: boolean
  disabled?: boolean
  placeholder?: string
}

const EXAMPLE_PROMPTS = [
  "Build a landing page for a SaaS product with hero, features, and pricing",
  "Create a REST API with CRUD endpoints using Next.js App Router",
  "Build a dashboard with charts and data tables using React",
  "Create a real-time chat app with Next.js and WebSockets",
]

export function ChatInput({
  onSubmit,
  onStop,
  isRunning = false,
  disabled = false,
  placeholder = "Describe what you want to build…",
}: ChatInputProps) {
  const [value, setValue] = React.useState("")
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [value])

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || isRunning || disabled) return
    onSubmit(trimmed)
    setValue("")
    if (textareaRef.current) textareaRef.current.style.height = "auto"
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="flex flex-col gap-3 border-t border-border-default bg-bg-surface p-4">
      {/* Example prompts — only show when no conversation yet */}
      {!isRunning && value === "" && (
        <div className="flex flex-wrap gap-1.5">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => setValue(prompt)}
              className="rounded-full border border-border-default bg-bg-glass px-3 py-1 text-caption text-text-secondary transition-colors hover:border-brand-primary/40 hover:bg-brand-subtle hover:text-brand-primary line-clamp-1 text-left"
            >
              {prompt.length > 40 ? prompt.slice(0, 40) + "…" : prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input row */}
      <form onSubmit={handleSubmit} className="relative flex items-end gap-2">
        <div className={cn(
          "flex flex-1 items-end gap-2 rounded-2xl border px-4 py-3 transition-all",
          "bg-bg-elevated border-border-default",
          "focus-within:border-border-focus focus-within:shadow-[0_0_0_3px_hsl(var(--color-border-focus)/0.15)]",
          disabled && "opacity-50 cursor-not-allowed",
        )}>
          <Sparkles className="h-4 w-4 flex-shrink-0 text-brand-primary mb-0.5" />
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled || isRunning}
            rows={1}
            className="flex-1 resize-none bg-transparent text-body text-text-primary placeholder:text-text-secondary outline-none disabled:cursor-not-allowed"
          />
        </div>

        {/* Send / Stop button */}
        {isRunning ? (
          <button
            type="button"
            onClick={onStop}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 transition-colors hover:bg-red-500/20"
          >
            <Square className="h-4 w-4 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className={cn(
              "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border transition-all",
              value.trim()
                ? "border-brand-primary/30 bg-brand-primary text-white shadow-brand-glow hover:bg-brand-hover"
                : "border-border-default bg-bg-elevated text-text-secondary cursor-not-allowed opacity-50"
            )}
          >
            <SendHorizonal className="h-4 w-4" />
          </button>
        )}
      </form>

      <p className="text-center text-caption text-text-secondary/50">
        Press <kbd className="rounded border border-border-default bg-bg-glass px-1 py-0.5 font-mono text-caption">Enter</kbd> to send, <kbd className="rounded border border-border-default bg-bg-glass px-1 py-0.5 font-mono text-caption">Shift+Enter</kbd> for new line
      </p>
    </div>
  )
}
