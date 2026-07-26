"use client"

import * as React from "react"
import { Loader2, TerminalSquare, Trash2, Play } from "lucide-react"
import { useRuntime } from "../hooks/use-runtime"
import { cn } from "@/shared/utils/cn"

export function Terminal() {
  const { status, output, runCommand, clearOutput, installAndRun } = useRuntime()
  const outputEndRef = React.useRef<HTMLDivElement>(null)
  const [inputValue, setInputValue] = React.useState("")

  // Auto-scroll to bottom as output grows
  React.useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [output])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = inputValue.trim()
    if (!cmd) return
    setInputValue("")
    runCommand(cmd)
  }

  return (
    <div className="flex h-full flex-col bg-bg-base font-mono text-caption">
      {/* Terminal Toolbar */}
      <div className="flex h-9 flex-shrink-0 items-center justify-between border-b border-border-default bg-bg-surface px-4">
        <div className="flex items-center gap-2 text-caption text-text-secondary">
          <TerminalSquare className="h-3.5 w-3.5" />
          <span className="font-semibold tracking-wider uppercase">Terminal</span>
          <StatusBadge status={status} />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={installAndRun}
            disabled={status === "booting" || status === "running"}
            className="flex items-center gap-1.5 rounded px-2 py-1 text-caption text-brand-primary hover:bg-brand-subtle transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Play className="h-3 w-3" />
            Run
          </button>
          <button
            onClick={clearOutput}
            className="flex items-center gap-1.5 rounded px-2 py-1 text-caption text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Output area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5">
        {output.map((line, i) => (
          <TerminalLine key={i} line={line} />
        ))}
        <div ref={outputEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex h-9 flex-shrink-0 items-center gap-2 border-t border-border-default bg-bg-surface px-4"
      >
        <span className="text-brand-primary font-bold select-none">$</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a command..."
          disabled={status === "booting" || status === "running"}
          className="flex-1 bg-transparent text-caption text-text-primary placeholder:text-text-secondary outline-none disabled:opacity-40"
        />
      </form>
    </div>
  )
}

function TerminalLine({ line }: { line: string }) {
  const isError = line.toLowerCase().includes("error") || line.toLowerCase().includes("failed")
  const isSuccess = line.includes("✓") || line.includes("ready") || line.includes("done")
  const isCommand = line.startsWith("$")
  const isInfo = line.startsWith("[AgentForge]")

  return (
    <div
      className={cn(
        "whitespace-pre-wrap leading-5 font-mono",
        isError && "text-red-400",
        isSuccess && "text-emerald-400",
        isCommand && "text-brand-primary font-semibold",
        isInfo && "text-text-secondary italic",
        !isError && !isSuccess && !isCommand && !isInfo && "text-text-primary"
      )}
    >
      {line}
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1 rounded-full px-2 py-0.5 text-caption",
        status === "ready" && "bg-emerald-500/10 text-emerald-400",
        status === "booting" && "bg-brand-subtle text-brand-primary",
        status === "running" && "bg-amber-500/10 text-amber-400",
        status === "error" && "bg-red-500/10 text-red-400",
        status === "idle" && "bg-bg-elevated text-text-secondary"
      )}
    >
      {status === "booting" || status === "running" ? (
        <Loader2 className="h-2.5 w-2.5 animate-spin" />
      ) : (
        <span className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "ready" && "bg-emerald-400",
          status === "error" && "bg-red-400",
          status === "idle" && "bg-text-secondary"
        )} />
      )}
      {status}
    </span>
  )
}
