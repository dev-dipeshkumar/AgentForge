"use client"

import { useCallback } from 'react'
import { runPipeline } from '../orchestrator'
import { useAgentStore } from '../stores/agent-store'

/**
 * useOrchestrator — the primary hook for triggering and monitoring the
 * multi-agent pipeline from any UI component.
 *
 * Usage:
 *   const { start, reset, pipelineStatus, agents, tasks } = useOrchestrator()
 *   await start("Build me a todo app with Next.js")
 */
export function useOrchestrator() {
  const pipelineStatus = useAgentStore((s) => s.pipelineStatus)
  const agents = useAgentStore((s) => s.agents)
  const tasks = useAgentStore((s) => s.tasks)
  const generatedFiles = useAgentStore((s) => s.generatedFiles)
  const plan = useAgentStore((s) => s.plan)
  const architecture = useAgentStore((s) => s.architecture)
  const reviewResult = useAgentStore((s) => s.reviewResult)
  const reset = useAgentStore((s) => s.reset)

  const isRunning = pipelineStatus !== 'idle' && pipelineStatus !== 'done' && pipelineStatus !== 'error'

  const start = useCallback(async (prompt: string) => {
    if (isRunning) return
    await runPipeline(prompt)
  }, [isRunning])

  const agentList = [
    agents.planner,
    agents.architect,
    agents.coder,
    agents.reviewer,
    agents.deployer,
  ]

  return {
    start,
    reset,
    isRunning,
    pipelineStatus,
    agents,
    agentList,
    tasks,
    generatedFiles,
    plan,
    architecture,
    reviewResult,
  }
}
