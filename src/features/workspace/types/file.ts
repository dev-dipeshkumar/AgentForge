export type FileType = 'file' | 'directory'

export interface FileSystemNode {
  id: string
  name: string
  type: FileType
  parentId: string | null
  content?: string
  isExpanded?: boolean
}

export interface WorkspaceProject {
  id: string
  name: string
  nodes: Record<string, FileSystemNode>
  selectedFileId: string | null
}
