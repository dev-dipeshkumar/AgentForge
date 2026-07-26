"use client"

import * as React from "react"
import { ChevronRight, ChevronDown, Folder, FileText } from "lucide-react"
import { useShallow } from "zustand/react/shallow"
import { useFileStore } from "../stores/file-store"
import { cn } from "@/shared/utils/cn"

interface FileTreeNodeProps {
  nodeId: string
  level: number
}

// Memoize the node to prevent unnecessary re-renders when unrelated files change
const FileTreeNode = React.memo(({ nodeId, level }: FileTreeNodeProps) => {
  const node = useFileStore(state => state.nodes[nodeId])
  const selectedFileId = useFileStore(state => state.selectedFileId)
  const toggleDirectory = useFileStore(state => state.toggleDirectory)
  const selectFile = useFileStore(state => state.selectFile)
  
  // Use shallow equality so we only re-render if the actual child IDs change
  const children = useFileStore(useShallow(state => 
    Object.values(state.nodes).filter(n => n.parentId === nodeId)
  ))

  if (!node) return null

  const isSelected = selectedFileId === nodeId
  const paddingLeft = `${level * 12 + 8}px`

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (node.type === 'directory') {
      toggleDirectory(node.id)
    } else {
      selectFile(node.id)
    }
  }

  return (
    <div>
      <div 
        className={cn(
          "flex items-center py-1.5 px-2 cursor-pointer transition-colors group select-none text-body",
          isSelected 
            ? "bg-brand-subtle text-brand-primary" 
            : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
        )}
        style={{ paddingLeft }}
        onClick={handleClick}
      >
        <span className="flex items-center justify-center w-4 h-4 mr-1 text-text-secondary group-hover:text-text-primary">
          {node.type === 'directory' ? (
            node.isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />
          ) : (
            <span className="w-3 h-3" /> // spacer
          )}
        </span>
        
        <span className="flex items-center justify-center w-4 h-4 mr-2">
          {node.type === 'directory' ? (
            <Folder className={cn("w-3.5 h-3.5", isSelected ? "text-brand-primary" : "text-brand-primary/80")} />
          ) : (
            <FileText className={cn("w-3.5 h-3.5", isSelected ? "text-brand-primary" : "text-text-secondary")} />
          )}
        </span>
        
        <span className="truncate text-caption">{node.name}</span>
      </div>

      {node.type === 'directory' && node.isExpanded && (
        <div>
          {children
            // Sort directories first, then alphabetically
            .sort((a, b) => {
              if (a.type === b.type) return a.name.localeCompare(b.name)
              return a.type === 'directory' ? -1 : 1
            })
            .map(child => (
              <FileTreeNode key={child.id} nodeId={child.id} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
})
FileTreeNode.displayName = "FileTreeNode"

export function FileTree() {
  // Find all root nodes (parentId === null)
  const rootNodes = useFileStore(state => 
    Object.values(state.nodes).filter(n => n.parentId === null)
  )

  return (
    <div className="w-full flex flex-col py-2">
      {rootNodes
        .sort((a, b) => {
          if (a.type === b.type) return a.name.localeCompare(b.name)
          return a.type === 'directory' ? -1 : 1
        })
        .map(node => (
          <FileTreeNode key={node.id} nodeId={node.id} level={0} />
        ))
      }
    </div>
  )
}
