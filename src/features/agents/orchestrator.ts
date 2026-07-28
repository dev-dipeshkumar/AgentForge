/**
 * AgentForge Orchestrator
 *
 * The central engine that coordinates the multi-agent pipeline:
 * Planner → Architect → Coder → Reviewer → (optionally) Deployer
 *
 * Each agent streams its output to the AgentStore in real time.
 * Generated files are written to the FileStore so they appear in the editor.
 */

import { aiService } from '@/core/ai/ai-service'
import { getAgent } from './agent-registry'
import { useAgentStore } from './stores/agent-store'
import { useFileStore } from '@/features/workspace/stores/file-store'
import { useMemoryStore } from '@/features/memory/stores/memory-store'
import { useChatStore } from '@/features/chat/stores/chat-store'
import type { AgentRole, AIMessage, AIToolCall } from './types/ai'
import type { AgentTask, GeneratedFile } from './stores/agent-store'
import { executeTool } from '@/core/tools/tool-executor'

// ── JSON extraction helper ────────────────────────────────────────────────────

function extractJSON(text: string): unknown {
  // Try to find JSON block (handles markdown fences)
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenceMatch ? fenceMatch[1]! : text
  try {
    return JSON.parse(raw.trim())
  } catch {
    // Fallback: scan for the first balanced {...} or [...] block instead of
    // a greedy match that swallows unrelated text between the first and last
    // braces.
    const tryParse = (slice: string) => {
      try { return JSON.parse(slice) } catch { return undefined }
    }
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i]
      if (ch !== '{' && ch !== '[') continue
      const close = ch === '{' ? '}' : ']'
      let depth = 0
      let inString = false
      let escape = false
      for (let j = i; j < raw.length; j++) {
        const c = raw[j]
        if (inString) {
          if (escape) { escape = false; continue }
          if (c === '\\') { escape = true; continue }
          if (c === '"') inString = false
        } else {
          if (c === '"') inString = true
          else if (c === ch) depth++
          else if (c === close) {
            depth--
            if (depth === 0) {
              const parsed = tryParse(raw.slice(i, j + 1))
              if (parsed !== undefined) return parsed
              break
            }
          }
        }
      }
    }
    throw new Error('Could not extract JSON from agent response')
  }
}

// ── Single agent runner with tool-calling loop ───────────────────────────────

async function runAgent(
  role: AgentRole,
  messages: AIMessage[]
): Promise<{ raw: string; parsed: unknown }> {
  const store = useAgentStore.getState()
  const agent = getAgent(role)
  const memory = useMemoryStore.getState()

  store.setAgentStatus(role, 'streaming')

  // Inject memory into the system prompt
  let memoryInjections = ''
  if (memory.globalContext) {
    memoryInjections += `\n\n## Global Context\n${memory.globalContext}`
  }
  
  const activeRules = memory.rules.filter((r) => r.isActive)
  if (activeRules.length > 0) {
    memoryInjections += `\n\n## Project Rules\nYou MUST strictly follow these rules:\n`
    activeRules.forEach((r, i) => {
      memoryInjections += `${i + 1}. ${r.content}\n`
    })
  }

  // Conversation history for this agent run (includes tool call results)
  const conversationMessages: AIMessage[] = [
    { role: 'system', content: agent.systemPrompt + memoryInjections },
    ...messages,
  ]

  let raw = ''
  // Agentic loop: agent may call tools multiple times before finishing
  const MAX_TOOL_ROUNDS = 6
  let round = 0

  try {
    while (round < MAX_TOOL_ROUNDS) {
      round++
      let roundRaw = ''
      const pendingToolCalls: AIToolCall[] = []

      for await (const chunk of aiService.streamCompletion({
        messages: conversationMessages,
        model: agent.model,
        provider: 'puter',
        temperature: agent.temperature,
        tools: agent.tools || [],
      })) {
        if (chunk.type === 'text_delta' && chunk.delta) {
          roundRaw += chunk.delta
          raw += chunk.delta
          store.appendAgentOutput(role, chunk.delta)
        }

        if (chunk.type === 'tool_call' && chunk.toolCall) {
          pendingToolCalls.push(chunk.toolCall)
        }

        if (chunk.type === 'error') throw new Error(chunk.error)
        if (chunk.type === 'done') break
      }

      // If agent made tool calls, execute them and feed results back
      if (pendingToolCalls.length > 0) {
        // Add assistant's partial message to history
        if (roundRaw.trim()) {
          conversationMessages.push({ role: 'assistant', content: roundRaw })
        }

        // Execute each tool and build tool result messages
        for (const toolCall of pendingToolCalls) {
          store.appendAgentOutput(role, `\n[Tool: ${toolCall.name}(${JSON.stringify(toolCall.arguments)})...]\n`)
          
          if (toolCall.name === 'image_generate') {
            try {
              const args = typeof toolCall.arguments === 'string' ? JSON.parse(toolCall.arguments) : toolCall.arguments
              useChatStore.getState().addMessage({
                id: `sys-${Date.now()}`,
                role: 'system',
                content: `🎨 Forge is generating an image: "${args.prompt}"...`,
                createdAt: new Date().toISOString()
              })
            } catch (e) {}
          }

          const result = await executeTool(toolCall)
          store.appendAgentOutput(role, `[Result: ${result.output.slice(0, 200)}]\n`)

          conversationMessages.push({
            role: 'tool',
            content: result.output,
            toolCallId: result.toolCallId,
            name: result.toolName,
          })
        }
        // Continue loop — agent will process tool results
        continue
      }

      // No tool calls means agent is done reasoning
      break
    }

    const parsed = extractJSON(raw)
    store.setAgentParsedOutput(role, parsed)
    store.setAgentStatus(role, 'done')

    return { raw, parsed }
  } catch (err: any) {
    const msg = err?.message ?? 'Agent run failed'
    store.setAgentError(role, msg)
    throw err
  }
}

// ── File store sync ───────────────────────────────────────────────────────────

function syncFilesToFileStore(files: GeneratedFile[]) {
  const fileStore = useFileStore.getState()

  // Reset the file store to the generated project
  for (const file of files) {
    const parts = file.path.split('/')
    let parentId: string | null = null

    // Ensure all parent directories exist
    for (let i = 0; i < parts.length - 1; i++) {
      const dirName = parts[i]!
      const dirId = parts.slice(0, i + 1).join('/')

      if (!fileStore.nodes[dirId]) {
        fileStore.createNode({
          id: dirId,
          name: dirName,
          type: 'directory',
          parentId,
          isExpanded: i === 0, // Only expand root dir
        })
      }
      parentId = dirId
    }

    // Create the file node
    const fileName = parts[parts.length - 1]!
    const fileId = file.path
    if (!fileStore.nodes[fileId]) {
      fileStore.createNode({
        id: fileId,
        name: fileName,
        type: 'file',
        parentId,
        content: file.content,
      })
    } else {
      fileStore.updateFileContent(fileId, file.content)
    }
  }
}

// ── Main Orchestrator ─────────────────────────────────────────────────────────

export async function runPipeline(userPrompt: string): Promise<void> {
  const store = useAgentStore.getState()
  store.startPipeline(userPrompt)

  try {
    // ── Phase 1: Planning ─────────────────────────────────────────────────────
    store.setPipelineStatus('planning')

    const { parsed: plan } = await runAgent('planner', [
      { role: 'user', content: userPrompt },
    ])
    store.setPlan(plan)

    // Extract tasks from plan for progress tracking
    const planData = plan as any
    const tasks: AgentTask[] = (planData?.tasks ?? []).map((t: any, i: number) => ({
      id: t.id ?? `task-${i}`,
      title: t.title ?? `Task ${i + 1}`,
      description: t.description ?? '',
      complexity: t.complexity ?? 1,
      status: 'pending',
    }))
    store.setTasks(tasks)

    // ── Phase 2: Architecture ─────────────────────────────────────────────────
    store.setPipelineStatus('architecting')

    const { parsed: architecture } = await runAgent('architect', [
      { role: 'user', content: userPrompt },
      { role: 'assistant', content: JSON.stringify(plan) },
      {
        role: 'user',
        content: 'Based on this plan, design the complete file architecture.',
      },
    ])
    store.setArchitecture(architecture)

    // ── Phase 3: Code Generation ──────────────────────────────────────────────
    store.setPipelineStatus('coding')
    store.setAgentStatus('coder', 'streaming')

    const allFiles: GeneratedFile[] = []

    // Generate code for each task
    for (const task of tasks) {
      store.updateTask(task.id, { status: 'in_progress' })

      const { parsed: files } = await runAgent('coder', [
        { role: 'user', content: userPrompt },
        { role: 'assistant', content: JSON.stringify(plan) },
        { role: 'assistant', content: JSON.stringify(architecture) },
        {
          role: 'user',
          content: `Now implement task: "${task.title}"\n\n${task.description}`,
        },
      ])

      const taskFiles = (Array.isArray(files) ? files : []) as GeneratedFile[]
      allFiles.push(...taskFiles)

      // Write to agent store
      for (const f of taskFiles) {
        store.addGeneratedFile(f)
      }

      // Fail the task explicitly when no files were produced so the UI
      // doesn't silently advance with an empty result.
      store.updateTask(task.id, { status: taskFiles.length > 0 ? 'done' : 'failed' })
      if (taskFiles.length === 0) {
        throw new Error(`Coder produced no files for task "${task.title}"`)
      }
    }

    // Sync all generated files to the file explorer
    syncFilesToFileStore(allFiles)

    // ── Phase 4: Review ───────────────────────────────────────────────────────
    store.setPipelineStatus('reviewing')

    const { parsed: reviewResult } = await runAgent('reviewer', [
      { role: 'user', content: userPrompt },
      { role: 'assistant', content: JSON.stringify(plan) },
      {
        role: 'user',
        content: `Review these generated files:\n${JSON.stringify(allFiles.map((f) => ({ path: f.path, preview: f.content.slice(0, 500) })))}`,
      },
    ])
    store.setReviewResult(reviewResult)

    // ── Done ──────────────────────────────────────────────────────────────────
    store.setPipelineStatus('done')
  } catch (err: any) {
    store.setPipelineStatus('error')
    console.error('[Orchestrator] Pipeline failed:', err)
    throw err
  }
}
