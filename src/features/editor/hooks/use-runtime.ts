"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { useFileStore } from "@/features/workspace/stores/file-store"
import { usePreviewStore } from "@/features/preview/stores/preview-store"

interface RuntimeState {
  status: "idle" | "booting" | "ready" | "running" | "error"
  output: string[]
  error: string | null
}

interface UseRuntimeReturn extends RuntimeState {
  runCommand: (command: string) => Promise<void>
  clearOutput: () => void
  installAndRun: () => Promise<void>
}

/**
 * useRuntime — WebContainers integration hook
 *
 * Boots a WebContainer instance, mounts the virtual filesystem from Zustand,
 * and exposes a runCommand() API for executing shell commands.
 *
 * WebContainers require Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy
 * headers (already configured in next.config.ts).
 */
export function useRuntime(): UseRuntimeReturn {
  const containerRef = useRef<any>(null)
  const [state, setState] = useState<RuntimeState>({
    status: "idle",
    output: [],
    error: null,
  })

  const nodes = useFileStore((s) => s.nodes)

  const addOutput = useCallback((line: string) => {
    setState((prev) => ({ ...prev, output: [...prev.output, line] }))
  }, [])

  const clearOutput = useCallback(() => {
    setState((prev) => ({ ...prev, output: [] }))
  }, [])

  // Convert our Zustand flat-map file store into WebContainer's nested FileSystemTree format
  const buildFileSystemTree = useCallback(() => {
    const tree: Record<string, any> = {}

    const buildSubtree = (parentId: string | null): Record<string, any> => {
      const children = Object.values(nodes).filter(
        (n) => n.parentId === parentId
      )
      const subtree: Record<string, any> = {}

      for (const node of children) {
        if (node.type === "file") {
          let contents: string | Uint8Array = node.content ?? ""
          
          // Decode Data URIs into Uint8Array for binary files (images)
          if (typeof contents === "string" && contents.startsWith("data:")) {
            const base64Index = contents.indexOf("base64,")
            if (base64Index !== -1) {
              const base64Str = contents.substring(base64Index + 7)
              const binaryStr = atob(base64Str)
              const bytes = new Uint8Array(binaryStr.length)
              for (let i = 0; i < binaryStr.length; i++) {
                bytes[i] = binaryStr.charCodeAt(i)
              }
              contents = bytes
            }
          }

          subtree[node.name] = {
            file: { contents },
          }
        } else {
          subtree[node.name] = {
            directory: buildSubtree(node.id),
          }
        }
      }
      return subtree
    }

    return buildSubtree(null)
  }, [nodes])

  const boot = useCallback(async () => {
    if (containerRef.current) return

    setState((prev) => ({ ...prev, status: "booting" }))
    addOutput("[AgentForge] Booting WebContainer runtime...")

    try {
      // Dynamic import to avoid SSR issues
      const { WebContainer } = await import("@webcontainer/api")
      const instance = await WebContainer.boot()
      containerRef.current = instance

      // Mount initial filesystem
      const fileSystemTree = buildFileSystemTree()
      await instance.mount(fileSystemTree)

      // Listen for server ready event
      instance.on("server-ready", (port: number, url: string) => {
        addOutput(`[AgentForge] Dev server ready at: ${url}`)
        usePreviewStore.getState().setPreviewUrl(url)
        setState((prev) => ({ ...prev, status: "ready" }))
      })

      setState((prev) => ({ ...prev, status: "ready" }))
      addOutput("[AgentForge] WebContainer ready ✓")
    } catch (err: any) {
      const message = err?.message ?? "Unknown error"
      setState((prev) => ({
        ...prev,
        status: "error",
        error: message,
      }))
      addOutput(`[AgentForge] Error: ${message}`)
    }
  }, [addOutput, buildFileSystemTree])

  const mountedRef = useRef(true)
  const safeSetState = useCallback((updater: (prev: RuntimeState) => RuntimeState) => {
    if (!mountedRef.current) return
    setState(updater)
  }, [])
  const safeAddOutput = useCallback((line: string) => {
    if (!mountedRef.current) return
    addOutput(line)
  }, [addOutput])

  const runCommand = useCallback(
    async (command: string) => {
      if (!containerRef.current) {
        safeAddOutput("[AgentForge] Runtime not ready. Booting first...")
        await boot()
      }

      const container = containerRef.current
      if (!container) return

      safeSetState((prev) => ({ ...prev, status: "running" }))
      safeAddOutput(`$ ${command}`)

      const tokens = command.trim().split(/\s+/)
      const cmd = tokens.shift() ?? ""
      const proc = await container.spawn(cmd, tokens)

      // Drain output fully so late output isn't lost when the process exits.
      const exitPromise = proc.exit
      const pipePromise = proc.output.pipeTo(
        new WritableStream({
          write(data: string) {
            safeAddOutput(data)
          },
        })
      )
      const settled = await Promise.race([pipePromise, exitPromise])
      const exitCode = settled === pipePromise ? await proc.exit : (settled as number)
      safeAddOutput(`[Process exited with code ${exitCode}]`)
      safeSetState((prev) => ({ ...prev, status: "ready" }))
    },
    [boot, safeAddOutput, safeSetState]
  )

  const installAndRun = useCallback(async () => {
    await runCommand("npm install")
    await runCommand("npm run dev")
  }, [runCommand])

  // Boot on mount and tear down the WebContainer on unmount so listeners and
  // post-unmount setState calls don't leak.
  useEffect(() => {
    mountedRef.current = true
    boot()
    return () => {
      mountedRef.current = false
      const container = containerRef.current as { teardown?: () => Promise<void> } | null
      containerRef.current = null
      container?.teardown?.().catch(() => { /* ignore teardown errors */ })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    ...state,
    runCommand,
    clearOutput,
    installAndRun,
  }
}
