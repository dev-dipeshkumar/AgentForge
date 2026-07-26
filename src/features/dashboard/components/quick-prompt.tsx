"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { easings } from "@/shared/animations"
import { Zap, ChevronDown } from "lucide-react"
import { cn } from "@/shared/utils/cn"

const FRAMEWORKS = ["Next.js", "React", "Vue", "SvelteKit", "Express", "FastAPI"]

const SUGGESTIONS = [
  "Build a SaaS app with authentication and billing",
  "Create a REST API with database integration",
  "Build a real-time dashboard with charts",
  "Create a landing page with animations",
]

export function QuickPrompt() {
  const [prompt, setPrompt] = React.useState("")
  const [framework, setFramework] = React.useState("Next.js")
  const [showFrameworks, setShowFrameworks] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [prompt])

  const handleSubmit = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    // In production: create workspace, redirect to /workspace/[id]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: easings.smooth }}
      className="relative rounded-2xl border border-border-default bg-bg-glass backdrop-glass shadow-level-2 overflow-hidden transition-all focus-within:border-brand-primary focus-within:shadow-level-3"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-32 bg-brand-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative p-5">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-subtle border border-brand-primary/20 shadow-brand-glow">
            <Zap className="h-5 w-5 text-brand-primary" />
          </div>

          {/* Textarea */}
          <div className="flex-1 min-w-0 mt-2">
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit()
              }}
              placeholder="Describe what you want to build... (⌘↵ to start)"
              rows={1}
              className={cn(
                "w-full resize-none bg-transparent text-h3 text-text-primary",
                "placeholder:text-text-tertiary focus:outline-none",
                "leading-relaxed min-h-[32px] tracking-wide"
              )}
            />
          </div>
        </div>

        {/* Bottom toolbar */}
        <div className="mt-4 flex items-center justify-between gap-4">
          {/* Framework picker */}
          <div className="relative">
            <button
              onClick={() => setShowFrameworks(!showFrameworks)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border border-border-default bg-bg-surface px-3 py-1.5",
                "text-small font-medium text-text-secondary hover:text-text-primary hover:border-border-strong",
                "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
              )}
            >
              {framework}
              <ChevronDown className={cn("h-3 w-3 transition-transform", showFrameworks && "rotate-180")} />
            </button>

            <AnimatePresence>
              {showFrameworks && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full mb-2 left-0 z-20 w-40 rounded-xl border border-border-default bg-bg-elevated shadow-level-3 overflow-hidden"
                >
                  {FRAMEWORKS.map((f) => (
                    <button
                      key={f}
                      onClick={() => { setFramework(f); setShowFrameworks(false) }}
                      className={cn(
                        "flex w-full items-center px-3 py-2 text-body transition-colors hover:bg-bg-surface",
                        f === framework ? "text-brand-primary font-medium" : "text-text-primary"
                      )}
                    >
                      {f}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || loading}
            className={cn(
              "flex items-center gap-2 rounded-xl px-5 py-2 text-body font-semibold transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
              prompt.trim()
                ? "bg-brand-primary text-text-primary shadow-brand-glow hover:bg-brand-hover hover:-translate-y-0.5"
                : "bg-bg-surface text-text-tertiary cursor-not-allowed"
            )}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Forging...
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5" />
                Start Building
              </>
            )}
          </button>
        </div>
      </div>

      {/* Suggestions */}
      <div className="border-t border-brand-primary/10 bg-brand-subtle px-5 py-4">
        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide mask-fade-right">
          <span className="text-small font-semibold uppercase tracking-wider text-brand-primary shrink-0">Try:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setPrompt(s)}
              className={cn(
                "shrink-0 rounded-full border border-border-default bg-bg-surface px-3.5 py-1.5 text-small text-text-secondary",
                "hover:text-text-primary hover:border-brand-primary hover:bg-bg-elevated hover:shadow-brand-glow transition-all duration-200"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
