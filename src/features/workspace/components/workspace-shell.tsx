"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Home, Play, ChevronRight, Files, MessageSquare, Terminal as TerminalIcon } from "lucide-react"

import { Button } from "@/shared/ui/button"
import { cn } from "@/shared/utils/cn"
import { FileTree } from "./file-tree"
import { CodeEditor } from "@/features/editor/components/code-editor"
import { EditorTabs } from "@/features/editor/components/editor-tabs"
import { Terminal } from "@/features/editor/components/terminal"
import { ChatPanel } from "@/features/chat/components/chat-panel"
import { MemoryPanel } from "@/features/memory/components/memory-panel"
import { PreviewPanel } from "@/features/preview/components/preview-panel"
import { DeployModal } from "@/features/deploy/components/deploy-modal"
import { getTemplate } from "@/features/templates/template-registry"
import { useFileStore } from "@/features/workspace/stores/file-store"
import { Brain, Code2, MonitorPlay } from "lucide-react"

interface WorkspaceShellProps {
  projectId: string
  children?: React.ReactNode
}

export function WorkspaceShell({ projectId, children }: WorkspaceShellProps) {
  const [activeSidebarTab, setActiveSidebarTab] = React.useState<"explorer" | "memory">("explorer")
  const [activeRightTab, setActiveRightTab] = React.useState<"code" | "preview">("code")
  const [isDeployModalOpen, setIsDeployModalOpen] = React.useState(false)

  const searchParams = useSearchParams()
  const templateId = searchParams.get("template")

  // On mount, if a template is requested and the store is empty, initialize it
  React.useEffect(() => {
    if (!templateId) return
    const template = getTemplate(templateId)
    if (!template) return

    const fileStore = useFileStore.getState()
    // Only initialize if the project is empty (no files)
    const hasFiles = Object.keys(fileStore.nodes).length > 0
    if (hasFiles) return

    // Reconstruct directory structure and files
    template.files.forEach((file) => {
      const parts = file.path.split('/')
      let parentId: string | null = null

      for (let i = 0; i < parts.length - 1; i++) {
        const dirName = parts[i]!
        const dirId = parts.slice(0, i + 1).join('/')

        if (!fileStore.nodes[dirId]) {
          fileStore.createNode({
            id: dirId,
            name: dirName,
            type: 'directory',
            parentId,
            isExpanded: true,
          })
        }
        parentId = dirId
      }

      const fileName = parts[parts.length - 1]!
      fileStore.createNode({
        id: file.path,
        name: fileName,
        type: 'file',
        parentId,
        content: file.content,
      })
    })
  }, [templateId])

  return (
    <div className="flex h-screen flex-col bg-bg-base text-text-primary">
      {/* Top Navigation Bar */}
      <header className="flex h-12 flex-shrink-0 items-center justify-between border-b border-border-default px-4 bg-bg-surface">
        <div className="flex items-center gap-x-2 text-caption">
          <Link href="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4 text-text-secondary" />
          <span className="font-semibold text-text-primary">{projectId}</span>
        </div>
        <div className="flex items-center gap-x-2">
          <Button 
            onClick={() => setActiveRightTab("preview")}
            variant="outline" 
            size="sm" 
            className={cn(
              "h-8 text-caption transition-colors",
              activeRightTab === "preview" 
                ? "bg-brand-primary/10 border-brand-primary/30 text-brand-primary" 
                : "bg-bg-glass border-border-default hover:bg-bg-elevated text-text-secondary hover:text-text-primary"
            )}
          >
            <Play className="mr-2 h-3.5 w-3.5" />
            Preview
          </Button>
          <Button 
            onClick={() => setIsDeployModalOpen(true)}
            variant="default" 
            size="sm" 
            className="h-8 text-caption shadow-brand-glow"
          >
            Deploy
          </Button>
        </div>
      </header>

      {/* Main Resizable Layout */}
      <div className="flex-1 overflow-hidden flex">
        
        {/* Left Sidebar (File Explorer / Memory) */}
        <div className="w-1/5 min-w-[200px] bg-bg-surface flex flex-col border-r border-border-default">
          <div className="flex h-10 flex-shrink-0 items-center border-b border-border-default">
            <button
              onClick={() => setActiveSidebarTab("explorer")}
              className={cn(
                "flex h-full flex-1 items-center justify-center gap-2 text-caption font-semibold tracking-wider uppercase transition-colors",
                activeSidebarTab === "explorer"
                  ? "border-b-2 border-brand-primary text-brand-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              )}
            >
              <Files className="h-4 w-4" /> Explorer
            </button>
            <button
              onClick={() => setActiveSidebarTab("memory")}
              className={cn(
                "flex h-full flex-1 items-center justify-center gap-2 text-caption font-semibold tracking-wider uppercase transition-colors",
                activeSidebarTab === "memory"
                  ? "border-b-2 border-brand-primary text-brand-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              )}
            >
              <Brain className="h-4 w-4" /> Memory
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            {activeSidebarTab === "explorer" ? <FileTree /> : <MemoryPanel />}
          </div>
        </div>

        {/* Middle Panel — AI Chat + Agent Pipeline */}
        <div className="w-1/4 bg-bg-base flex flex-col border-r border-border-default">
          <ChatPanel />
        </div>

        {/* Right Panel — Code Editor + Terminal (vertical split) */}
        <div className="flex-1 bg-bg-elevated flex flex-col">
          
          {/* Top Section (Code / Preview) */}
          <div className="flex-1 flex flex-col min-h-0">
            
            {/* Tabs for Right Panel */}
            <div className="flex h-10 flex-shrink-0 items-center border-b border-border-default bg-bg-surface px-2 gap-1">
              <button
                onClick={() => setActiveRightTab("code")}
                className={cn(
                  "flex items-center gap-2 rounded-t-md px-4 py-2 text-caption font-semibold transition-colors mt-1",
                  activeRightTab === "code"
                    ? "bg-bg-elevated text-text-primary border-t border-x border-border-default -mb-px"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-glass"
                )}
              >
                <Code2 className="h-4 w-4" /> Code
              </button>
              <button
                onClick={() => setActiveRightTab("preview")}
                className={cn(
                  "flex items-center gap-2 rounded-t-md px-4 py-2 text-caption font-semibold transition-colors mt-1",
                  activeRightTab === "preview"
                    ? "bg-bg-elevated text-text-primary border-t border-x border-border-default -mb-px"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-glass"
                )}
              >
                <MonitorPlay className="h-4 w-4" /> Preview
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              {activeRightTab === "code" ? (
                <div className="flex h-full flex-col">
                  <EditorTabs />
                  <div className="flex-1 overflow-hidden">
                    <CodeEditor />
                  </div>
                </div>
              ) : (
                <PreviewPanel />
              )}
            </div>
          </div>

          <div className="h-1 bg-border-default hover:bg-brand-primary transition-colors cursor-row-resize flex-shrink-0" />

          {/* Terminal */}
          <div className="h-32 flex flex-col flex-shrink-0">
            <Terminal />
          </div>
        </div>
        
      </div>

      <DeployModal 
        isOpen={isDeployModalOpen} 
        onClose={() => setIsDeployModalOpen(false)} 
        projectId={projectId} 
      />
    </div>
  )
}
