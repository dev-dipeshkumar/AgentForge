"use client"

import * as React from "react"
import { Bot, RotateCcw } from "lucide-react"
import { useChatStore } from "../stores/chat-store"
import { useOrchestrator } from "@/features/agents/hooks/use-orchestrator"
import { useAgentStore } from "@/features/agents/stores/agent-store"
import { ChatMessageBubble } from "./chat-message"
import { ChatInput } from "./chat-input"
import { AgentPipelinePanel } from "@/features/agents/components/agent-pipeline-panel"
import type { ChatMessage } from "../types/chat"

function generateId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function ChatPanel() {
  const messages = useChatStore((s) => s.messages)
  const addMessage = useChatStore((s) => s.addMessage)
  const clearMessages = useChatStore((s) => s.clearMessages)

  const { start, isRunning, pipelineStatus, reset: resetOrchestrator } = useOrchestrator()
  const generatedFiles = useAgentStore((s) => s.generatedFiles)

  const bottomRef = React.useRef<HTMLDivElement>(null)

  // Auto-scroll on new messages
  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Watch pipeline status changes and inject system messages
  const prevStatus = React.useRef<string>("idle")
  React.useEffect(() => {
    const status = pipelineStatus
    if (status === prevStatus.current) return
    prevStatus.current = status

    const systemMsgs: Record<string, string> = {
      planning:    "🧭 Nova is analyzing your requirements…",
      architecting:"🏗️ Athena is designing the project architecture…",
      coding:      "⚡ Forge is writing your code…",
      reviewing:   "🔍 Aegis is reviewing the generated code…",
      done:        `✅ Done! ${generatedFiles.length} files generated.`,
      error:       "❌ An error occurred in the pipeline.",
    }

    const content = systemMsgs[status]
    if (content) {
      addMessage({
        id: generateId(),
        role: status === "error" ? "error" : "system",
        content,
        createdAt: new Date().toISOString(),
      })
    }
  }, [pipelineStatus, addMessage, generatedFiles.length])

  const handleSubmit = async (userText: string) => {
    // Add user message to chat
    const userMsg: ChatMessage = {
      id: generateId(),
      role: "user",
      content: userText,
      createdAt: new Date().toISOString(),
    }
    addMessage(userMsg)

    // Trigger the full multi-agent pipeline
    try {
      await start(userText)
    } catch {
      addMessage({
        id: generateId(),
        role: "error",
        content: "The pipeline encountered an error. Please try again.",
        createdAt: new Date().toISOString(),
      })
    }
  }

  const handleReset = () => {
    clearMessages()
    resetOrchestrator()
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex h-10 flex-shrink-0 items-center justify-between border-b border-border-default bg-bg-surface px-4">
        <div className="flex items-center gap-2 text-caption font-semibold tracking-wider uppercase text-text-secondary">
          <Bot className="h-4 w-4" />
          Agent Chat
        </div>
        {messages.length > 0 && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 rounded px-2 py-1 text-caption text-text-secondary transition-colors hover:text-text-primary hover:bg-bg-elevated"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col py-2">
            {messages.map((msg) => (
              <ChatMessageBubble key={msg.id} message={msg} />
            ))}

            {/* Live agent pipeline panel — shown during generation */}
            {isRunning && (
              <div className="px-4 py-2">
                <AgentPipelinePanel />
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput
        onSubmit={handleSubmit}
        isRunning={isRunning}
        onStop={handleReset}
      />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      {/* Animated logo */}
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-brand-primary/10 animate-ping opacity-30" />
        <div className="absolute inset-2 rounded-full bg-brand-primary/20 animate-ping animation-delay-150 opacity-30" />
        <div className="relative flex h-full w-full items-center justify-center rounded-full border border-brand-primary/30 bg-brand-subtle">
          <Bot className="h-9 w-9 text-brand-primary" />
        </div>
      </div>

      <div>
        <h3 className="text-h3 font-bold text-text-primary">Meet your AI team</h3>
        <p className="mt-2 text-body text-text-secondary max-w-xs">
          Describe what you want to build. Your agents will plan, architect, code, and review a full application.
        </p>
      </div>

      {/* Agent cards */}
      <div className="grid grid-cols-1 gap-2 w-full max-w-xs">
        {[
          { emoji: "🧭", name: "Nova", role: "Plans your requirements" },
          { emoji: "🏗️", name: "Athena", role: "Designs the architecture" },
          { emoji: "⚡", name: "Forge", role: "Writes the code" },
          { emoji: "🔍", name: "Aegis", role: "Reviews for quality" },
        ].map((a) => (
          <div key={a.name} className="flex items-center gap-3 rounded-xl border border-border-default bg-bg-glass px-3 py-2">
            <span className="text-lg">{a.emoji}</span>
            <div className="text-left">
              <p className="text-caption font-semibold text-text-primary">{a.name}</p>
              <p className="text-caption text-text-secondary">{a.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
