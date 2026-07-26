"use client"

import * as React from "react"
import { User, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { motion } from "framer-motion"
import type { ChatMessage } from "../types/chat"

const AGENT_COLORS: Record<string, string> = {
  planner:   "text-violet-400",
  architect: "text-blue-400",
  coder:     "text-emerald-400",
  reviewer:  "text-amber-400",
  deployer:  "text-pink-400",
}

const AGENT_BG: Record<string, string> = {
  planner:   "bg-violet-500/10 border-violet-500/20",
  architect: "bg-blue-500/10 border-blue-500/20",
  coder:     "bg-emerald-500/10 border-emerald-500/20",
  reviewer:  "bg-amber-500/10 border-amber-500/20",
  deployer:  "bg-pink-500/10 border-pink-500/20",
}

const AGENT_EMOJI: Record<string, string> = {
  planner:   "🧭",
  architect: "🏗️",
  coder:     "⚡",
  reviewer:  "🔍",
  deployer:  "🚀",
}

interface ChatMessageProps {
  message: ChatMessage
}

export const ChatMessageBubble = React.memo(({ message }: ChatMessageProps) => {
  const isUser = message.role === "user"
  const isError = message.role === "error"
  const isSystem = message.role === "system"
  const agentRole = message.agentRole

  if (isSystem) {
    return (
      <div className="flex items-center justify-center py-2">
        <span className="flex items-center gap-1.5 rounded-full border border-border-default bg-bg-glass px-3 py-1 text-caption text-text-secondary">
          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
          {message.content}
        </span>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="mx-4 my-1 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3">
        <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
        <p className="text-body text-red-400">{message.content}</p>
      </div>
    )
  }

  return (
    <motion.div
      className={cn(
        "flex gap-3 px-4 py-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div className={cn(
        "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-caption",
        isUser
          ? "bg-brand-primary border-brand-primary/30 text-white"
          : agentRole
            ? cn(AGENT_BG[agentRole], "text-sm")
            : "bg-bg-elevated border-border-default text-text-secondary"
      )}>
        {isUser
          ? <User className="h-3.5 w-3.5" />
          : agentRole
            ? <span className="text-xs leading-none">{AGENT_EMOJI[agentRole]}</span>
            : <span className="text-xs">AF</span>
        }
      </div>

      {/* Bubble */}
      <div className={cn(
        "flex max-w-[85%] flex-col gap-1",
        isUser ? "items-end" : "items-start"
      )}>
        {/* Sender label */}
        {!isUser && (
          <span className={cn(
            "text-caption font-semibold",
            agentRole ? AGENT_COLORS[agentRole] : "text-text-secondary"
          )}>
            {message.agentName ?? "AgentForge"}
          </span>
        )}

        {/* Message content */}
        <div className={cn(
          "rounded-2xl border px-4 py-2.5 text-body leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-brand-primary/90 border-brand-primary/30 text-white"
            : agentRole
              ? cn("rounded-tl-sm", AGENT_BG[agentRole], "text-text-primary")
              : "rounded-tl-sm bg-bg-elevated border-border-default text-text-primary"
        )}>
          {message.isStreaming && message.content === "" ? (
            <span className="flex items-center gap-2 text-text-secondary">
              <Loader2 className="h-3 w-3 animate-spin" />
              Thinking…
            </span>
          ) : (
            <MessageContent content={message.content} isStreaming={message.isStreaming ?? false} />
          )}
        </div>

        {/* Meta info */}
        {message.meta && Object.keys(message.meta).length > 0 && (
          <MetaBadges meta={message.meta} />
        )}

        {/* Timestamp */}
        <span className="text-caption text-text-secondary/50 px-1">
          {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </motion.div>
  )
})
ChatMessageBubble.displayName = "ChatMessageBubble"

function MessageContent({ content, isStreaming }: { content: string; isStreaming?: boolean }) {
  return (
    <span className="whitespace-pre-wrap break-words">
      {content}
      {isStreaming && (
        <span className="inline-block ml-0.5 h-4 w-0.5 animate-pulse bg-current align-text-bottom" />
      )}
    </span>
  )
}

function MetaBadges({ meta }: { meta: Record<string, unknown> }) {
  return (
    <div className="flex flex-wrap gap-1.5 px-1">
      {Object.entries(meta).map(([key, val]) => (
        <span
          key={key}
          className="rounded-full border border-border-default bg-bg-glass px-2 py-0.5 text-caption text-text-secondary"
        >
          {key}: <span className="text-text-primary font-medium">{String(val)}</span>
        </span>
      ))}
    </div>
  )
}
