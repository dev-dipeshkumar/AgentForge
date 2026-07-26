/**
 * Tool Executor
 *
 * Maps tool names → concrete implementations that interact with:
 *  - useFileStore (file read/write/delete/list)
 *  - useRuntime (terminal execution via WebContainers)
 *  - Puter.js web search (browser-native)
 *  - useAgentStore (project summary)
 */

import { useFileStore } from '@/features/workspace/stores/file-store'
import { useAgentStore } from '@/features/agents/stores/agent-store'
import type { AIToolCall } from '@/features/agents/types/ai'

export interface ToolResult {
  toolCallId: string
  toolName: string
  output: string
  isError: boolean
}

// ── File tools ────────────────────────────────────────────────────────────────

// Helper to block path traversal attacks
function sanitizePath(path: string): string | null {
  if (path.includes('../') || path.includes('..\\')) return null
  if (path.startsWith('/')) return path.substring(1)
  return path
}

function file_read(args: { path: string }): string {
  const safePath = sanitizePath(args.path)
  if (!safePath) return `Error: Invalid path. Path traversal is not allowed.`

  const nodes = useFileStore.getState().nodes
  const node = Object.values(nodes).find(
    (n) => n.type === 'file' && (n.id === safePath || n.name === safePath.split('/').pop())
  )
  if (!node) return `Error: File not found: ${safePath}`
  return node.content ?? '(empty file)'
}

function file_write(args: { path: string; content: string }): string {
  const safePath = sanitizePath(args.path)
  if (!safePath) return `Error: Invalid path. Path traversal is not allowed.`

  // Payload size limit (e.g. 500KB) to prevent browser crashing
  const MAX_SIZE = 500 * 1024
  if (args.content.length > MAX_SIZE) {
    return `Error: Payload too large. Maximum file size is 500KB.`
  }

  const { nodes, createNode, updateFileContent } = useFileStore.getState()

  // Check if file already exists
  const existing = Object.values(nodes).find((n) => n.id === safePath)
  if (existing) {
    updateFileContent(existing.id, args.content)
    return `Updated: ${safePath}`
  }

  // Create directory chain if needed
  const parts = safePath.split('/')
  let parentId: string | null = null

  for (let i = 0; i < parts.length - 1; i++) {
    const dirId = parts.slice(0, i + 1).join('/')
    const dirName = parts[i]!

    if (!nodes[dirId]) {
      createNode({
        id: dirId,
        name: dirName,
        type: 'directory',
        parentId,
        isExpanded: i === 0,
      })
    }
    parentId = dirId
  }

  // Create the file
  const fileName = parts[parts.length - 1]!
  createNode({
    id: safePath,
    name: fileName,
    type: 'file',
    parentId,
    content: args.content,
  })

  return `Created: ${safePath}`
}

function file_delete(args: { path: string }): string {
  const safePath = sanitizePath(args.path)
  if (!safePath) return `Error: Invalid path. Path traversal is not allowed.`

  const { nodes, deleteNode } = useFileStore.getState()
  const node = nodes[safePath]
  if (!node) return `Error: Path not found: ${safePath}`
  
  deleteNode(safePath)
  return `Deleted: ${safePath}`
}

function file_list(args: { directory?: string }): string {
  const nodes = useFileStore.getState().nodes
  const prefix = args.directory ?? ''

  const matches = Object.values(nodes)
    .filter((n) => !prefix || n.id.startsWith(prefix))
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'directory' ? -1 : 1
      return a.id.localeCompare(b.id)
    })
    .map((n) => `${n.type === 'directory' ? '📁' : '📄'} ${n.id}`)

  return matches.length > 0
    ? matches.join('\n')
    : `No files found${prefix ? ` in ${prefix}` : ''}`
}

// ── Terminal tool ─────────────────────────────────────────────────────────────

async function terminal_run(args: { command: string }): Promise<string> {
  // Access the runtime through the window-mounted container reference
  // The useRuntime hook is not accessible here directly (it's a React hook)
  // We use the global webcontainer instance stored on window
  const container = (window as any).__agentforge_wc

  if (!container) {
    return 'WebContainer not ready. Boot the runtime first by clicking "Run" in the terminal panel.'
  }

  // Blacklist of destructive/dangerous commands
  const DANGEROUS_COMMANDS = ['rm -rf', 'mkfs', 'dd', 'sudo', 'chmod -R 777']
  if (DANGEROUS_COMMANDS.some(cmd => args.command.includes(cmd))) {
    return 'Error: Command rejected for security reasons. Destructive commands are not allowed.'
  }

  const output: string[] = []
  const [cmd, ...rest] = args.command.split(' ')
  const process = await container.spawn(cmd!, rest)

  process.output.pipeTo(
    new WritableStream({
      write(data: string) { output.push(data) },
    })
  )

  const exitCode = await process.exit
  return `Exit code: ${exitCode}\n${output.join('')}`
}

// ── Web search tool ───────────────────────────────────────────────────────────

async function web_search(args: { query: string }): Promise<string> {
  // Use Puter.js AI to synthesize a web search summary
  const puter = (window as any).puter
  if (!puter) return 'Web search unavailable: Puter.js not loaded.'

  try {
    const response = await puter.ai.chat([
      {
        role: 'system',
        content: 'You are a search assistant. Given a query, provide a concise, factual summary based on your knowledge. Include key facts, API references, and code examples where relevant. Keep it under 500 words.',
      },
      {
        role: 'user',
        content: `Search query: ${args.query}`,
      },
    ])
    return response?.message?.content?.[0]?.text ?? 'No results found.'
  } catch (err: any) {
    return `Search error: ${err?.message ?? 'Unknown error'}`
  }
}

// ── Image Generation tool ──────────────────────────────────────────────────────

async function image_generate(args: { prompt: string; filename: string }): Promise<string> {
  const puter = (window as any).puter
  if (!puter) return 'Image generation unavailable: Puter.js not loaded.'

  try {
    // txt2img returns an HTMLImageElement
    const imgElement = await puter.ai.txt2img(args.prompt)
    if (!imgElement || !imgElement.src) {
      return 'Image generation failed: No image returned.'
    }

    let dataUri = imgElement.src

    // If it's a blob URL, we need to convert it to a Data URI for our FileStore
    if (dataUri.startsWith('blob:')) {
      const response = await fetch(dataUri)
      const blob = await response.blob()
      
      dataUri = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result as string)
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
    }

    // Save it to the FileStore (force it into the public directory)
    let safePath = args.filename
    if (!safePath.startsWith('public/')) {
      safePath = `public/${safePath.replace(/^\/+/, '')}`
    }

    const { nodes, createNode, updateFileContent } = useFileStore.getState()
    
    // Ensure public directory exists
    if (!nodes['public']) {
      createNode({
        id: 'public',
        name: 'public',
        type: 'directory',
        parentId: null,
        isExpanded: true
      })
    }

    // Check if file already exists
    const existing = Object.values(nodes).find((n) => n.id === safePath)
    if (existing) {
      updateFileContent(existing.id, dataUri)
    } else {
      createNode({
        id: safePath,
        name: safePath.split('/').pop()!,
        type: 'file',
        parentId: 'public',
        content: dataUri
      })
    }

    return `Image successfully generated and saved to: ${safePath}`
  } catch (err: any) {
    return `Image generation error: ${err?.message ?? 'Unknown error'}`
  }
}

// ── Project summary tool ──────────────────────────────────────────────────────

function project_summary(): string {
  const { nodes } = useFileStore.getState()
  const { tasks, generatedFiles, pipelineStatus } = useAgentStore.getState()

  const allNodes = Object.values(nodes)
  const fileCount = allNodes.filter((n) => n.type === 'file').length
  const dirCount = allNodes.filter((n) => n.type === 'directory').length

  // Try to detect tech stack from package.json
  const pkgNode = allNodes.find((n) => n.name === 'package.json')
  let techStack = 'Unknown'
  if (pkgNode?.content) {
    try {
      const pkg = JSON.parse(pkgNode.content)
      const deps = { ...pkg.dependencies, ...pkg.devDependencies }
      const detected: string[] = []
      if (deps.next) detected.push(`Next.js ${deps.next}`)
      if (deps.react) detected.push(`React ${deps.react}`)
      if (deps.tailwindcss) detected.push('Tailwind CSS')
      if (deps.typescript) detected.push('TypeScript')
      if (deps.zustand) detected.push('Zustand')
      techStack = detected.join(', ') || 'Unknown'
    } catch { /* ignore */ }
  }

  const completedTasks = tasks.filter((t) => t.status === 'done').length
  const totalTasks = tasks.length

  return JSON.stringify({
    files: fileCount,
    directories: dirCount,
    techStack,
    pipelineStatus,
    tasks: `${completedTasks}/${totalTasks} complete`,
    generatedFiles: generatedFiles.length,
  }, null, 2)
}

// ── Tool Executor ─────────────────────────────────────────────────────────────

/**
 * Execute a tool call and return its string output.
 * This is called by the orchestrator when an agent emits a tool_call chunk.
 */
export async function executeTool(toolCall: AIToolCall): Promise<ToolResult> {
  const { id, name, arguments: args } = toolCall

  try {
    let output: string

    switch (name) {
      case 'file_read':
        output = file_read(args as { path: string })
        break
      case 'file_write':
        output = file_write(args as { path: string; content: string })
        break
      case 'file_delete':
        output = file_delete(args as { path: string })
        break
      case 'file_list':
        output = file_list(args as { directory?: string })
        break
      case 'terminal_run':
        output = await terminal_run(args as { command: string })
        break
      case 'web_search':
        output = await web_search(args as { query: string })
        break
      case 'image_generate':
        output = await image_generate(args as { prompt: string; filename: string })
        break
      case 'project_summary':
        output = project_summary()
        break
      default:
        output = `Error: Unknown tool "${name}"`
    }

    return { toolCallId: id, toolName: name, output, isError: false }
  } catch (err: any) {
    return {
      toolCallId: id,
      toolName: name,
      output: `Tool execution error: ${err?.message ?? 'Unknown error'}`,
      isError: true,
    }
  }
}
