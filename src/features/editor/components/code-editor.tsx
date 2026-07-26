"use client"

import * as React from "react"
import { cn } from "@/shared/utils/cn"
import dynamic from "next/dynamic"
import { type OnMount } from "@monaco-editor/react"
import { useFileStore } from "@/features/workspace/stores/file-store"
import { useTheme } from "next-themes"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-bg-base text-text-tertiary">
      <div className="flex flex-col items-center gap-2">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
        <span className="text-small">Loading Editor...</span>
      </div>
    </div>
  ),
})

function getLanguageFromExtension(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase()
  switch (ext) {
    case "ts":
      return "typescript"
    case "tsx":
      return "typescript"
    case "js":
      return "javascript"
    case "jsx":
      return "javascript"
    case "json":
      return "json"
    case "css":
      return "css"
    case "html":
      return "html"
    case "md":
      return "markdown"
    case "yml":
    case "yaml":
      return "yaml"
    case "sh":
    case "bash":
      return "shell"
    default:
      return "plaintext"
  }
}

export function CodeEditor() {
  const selectedFileId = useFileStore((s) => s.selectedFileId)
  const nodes = useFileStore((s) => s.nodes)
  const updateFileContent = useFileStore((s) => s.updateFileContent)
  const { resolvedTheme } = useTheme()

  const selectedFile = selectedFileId ? nodes[selectedFileId] : null

  const handleEditorMount: OnMount = (editor, monaco) => {
    // Define a custom dark theme matching our design system
    monaco.editor.defineTheme("agentforge-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6b7280", fontStyle: "italic" },
        { token: "keyword", foreground: "a78bfa" },
        { token: "string", foreground: "34d399" },
        { token: "number", foreground: "f59e0b" },
        { token: "type", foreground: "60a5fa" },
      ],
      colors: {
        "editor.background": "#0f0f12",
        "editor.foreground": "#e2e8f0",
        "editor.lineHighlightBackground": "#1a1a24",
        "editor.selectionBackground": "#6d28d940",
        "editorLineNumber.foreground": "#4b5563",
        "editorLineNumber.activeForeground": "#9ca3af",
        "editorCursor.foreground": "#7c3aed",
        "editorIndentGuide.background1": "#1e1e2e",
        "editor.inactiveSelectionBackground": "#6d28d920",
      },
    })

    // Define a light theme
    monaco.editor.defineTheme("agentforge-light", {
      base: "vs",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6b7280", fontStyle: "italic" },
        { token: "keyword", foreground: "7c3aed" },
        { token: "string", foreground: "059669" },
        { token: "number", foreground: "d97706" },
        { token: "type", foreground: "2563eb" },
      ],
      colors: {
        "editor.background": "#fafafa",
        "editor.foreground": "#1e1e2e",
        "editor.lineHighlightBackground": "#f1f5f9",
        "editorLineNumber.foreground": "#9ca3af",
        "editorLineNumber.activeForeground": "#4b5563",
        "editorCursor.foreground": "#7c3aed",
      },
    })

    monaco.editor.setTheme(
      resolvedTheme === "light" ? "agentforge-light" : "agentforge-dark"
    )
  }

  const monacoTheme =
    resolvedTheme === "light" ? "agentforge-light" : "agentforge-dark"

  if (!selectedFile || selectedFile.type !== "file") {
    return (
      <div className="flex h-full w-full items-center justify-center flex-col gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-glass border border-border-default">
          <svg
            className="h-8 w-8 text-text-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-body font-medium text-text-primary">No file selected</p>
          <p className="mt-1 text-caption text-text-secondary">
            Select a file from the explorer to start editing
          </p>
        </div>
      </div>
    )
  }

  return (
    <MonacoEditor
      height="100%"
      language={getLanguageFromExtension(selectedFile.name)}
      value={selectedFile.content ?? ""}
      theme={monacoTheme}
      onMount={handleEditorMount}
      onChange={(value) => {
        if (selectedFileId && value !== undefined) {
          updateFileContent(selectedFileId, value)
        }
      }}
      options={{
        fontSize: 13,
        fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, Monaco, 'Courier New', monospace",
        fontLigatures: true,
        lineHeight: 22,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        wordWrap: "on",
        renderWhitespace: "selection",
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        smoothScrolling: true,
        padding: { top: 16, bottom: 16 },
        overviewRulerLanes: 0,
        hideCursorInOverviewRuler: true,
        renderLineHighlight: "all",
        scrollbar: {
          verticalScrollbarSize: 6,
          horizontalScrollbarSize: 6,
        },
      }}
    />
  )
}
