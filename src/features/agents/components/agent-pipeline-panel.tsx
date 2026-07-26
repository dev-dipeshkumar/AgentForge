"use client"

import * as React from "react"
import { CheckCircle2, Circle, Loader2, AlertCircle, Clock } from "lucide-react"
import { useAgentStore } from "../stores/agent-store"
import { cn } from "@/shared/utils/cn"
import type { AgentRun } from "../stores/agent-store"

const AGENT_ORDER: Array<{ role: string; emoji: string }> = [
  { role: 'planner',   emoji: '🧭' },
  { role: 'architect', emoji: '🏗️' },
  { role: 'coder',     emoji: '⚡' },
  { role: 'reviewer',  emoji: '🔍' },
  { role: 'deployer',  emoji: '🚀' },
]

export function AgentPipelinePanel() {
  const agents = useAgentStore((s) => s.agents)
  const pipelineStatus = useAgentStore((s) => s.pipelineStatus)
  const tasks = useAgentStore((s) => s.tasks)

  if (pipelineStatus === 'idle') return null

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Pipeline header */}
      <div className="flex items-center gap-2 text-caption font-semibold tracking-wider uppercase text-text-secondary mb-1">
        <span>Agent Pipeline</span>
        {pipelineStatus === 'done' && (
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-400 text-caption normal-case tracking-normal font-medium">
            Complete ✓
          </span>
        )}
        {pipelineStatus === 'error' && (
          <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-red-400 text-caption normal-case tracking-normal font-medium">
            Error
          </span>
        )}
      </div>

      {/* Agent rows */}
      {AGENT_ORDER.map(({ role, emoji }) => {
        const agent = agents[role as keyof typeof agents]
        if (!agent) return null
        return <AgentRow key={role} agent={agent} emoji={emoji} />
      })}

      {/* Task progress */}
      {tasks.length > 0 && (
        <div className="mt-2 border-t border-border-default pt-3">
          <p className="text-caption font-semibold tracking-wider uppercase text-text-secondary mb-2">
            Tasks ({tasks.filter((t) => t.status === 'done').length}/{tasks.length})
          </p>
          <div className="space-y-1">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2 text-caption">
                {task.status === 'done'      && <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0" />}
                {task.status === 'in_progress' && <Loader2 className="h-3 w-3 text-brand-primary animate-spin flex-shrink-0" />}
                {task.status === 'pending'   && <Circle className="h-3 w-3 text-text-secondary flex-shrink-0" />}
                {task.status === 'failed'    && <AlertCircle className="h-3 w-3 text-red-400 flex-shrink-0" />}
                <span className={cn(
                  "truncate",
                  task.status === 'done'       ? "text-text-secondary line-through" : "text-text-primary",
                  task.status === 'in_progress' ? "text-brand-primary font-medium" : "",
                )}>
                  {task.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function AgentRow({ agent, emoji }: { agent: AgentRun; emoji: string }) {
  const elapsed = agent.startedAt
    ? agent.completedAt
      ? Math.round((agent.completedAt - agent.startedAt) / 1000)
      : Math.round((Date.now() - agent.startedAt) / 1000)
    : null

  return (
    <div className={cn(
      "flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all",
      agent.status === 'streaming' && "border-brand-primary/40 bg-brand-subtle shadow-brand-glow",
      agent.status === 'done'      && "border-emerald-500/20 bg-emerald-500/5",
      agent.status === 'error'     && "border-red-500/20 bg-red-500/5",
      agent.status === 'idle'      && "border-border-default bg-bg-glass",
    )}>
      <span className="text-base">{emoji}</span>
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-caption font-semibold",
          agent.status === 'streaming' ? "text-brand-primary" : "text-text-primary",
          agent.status === 'done'      ? "text-emerald-400" : "",
          agent.status === 'error'     ? "text-red-400" : "",
          agent.status === 'idle'      ? "text-text-secondary" : "",
        )}>
          {agent.name}
        </p>
        {agent.status === 'streaming' && (
          <p className="text-caption text-text-secondary truncate mt-0.5">
            {agent.output.slice(-80) || 'Thinking…'}
          </p>
        )}
        {agent.status === 'error' && agent.error && (
          <p className="text-caption text-red-400 truncate mt-0.5">{agent.error}</p>
        )}
      </div>

      <div className="flex-shrink-0 flex items-center gap-1.5">
        {elapsed !== null && (
          <span className="flex items-center gap-1 text-caption text-text-secondary">
            <Clock className="h-2.5 w-2.5" />
            {elapsed}s
          </span>
        )}
        {agent.status === 'streaming' && <Loader2 className="h-4 w-4 text-brand-primary animate-spin" />}
        {agent.status === 'done'      && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
        {agent.status === 'error'     && <AlertCircle className="h-4 w-4 text-red-400" />}
        {agent.status === 'idle'      && <Circle className="h-4 w-4 text-text-secondary/40" />}
      </div>
    </div>
  )
}
