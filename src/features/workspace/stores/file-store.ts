import { create } from 'zustand'
import { FileSystemNode } from '../types/file'

interface FileStoreState {
  nodes: Record<string, FileSystemNode>
  selectedFileId: string | null
  
  // Actions
  selectFile: (id: string | null) => void
  toggleDirectory: (id: string) => void
  createNode: (node: FileSystemNode) => void
  updateFileContent: (id: string, content: string) => void
  deleteNode: (id: string) => void
}

// Dummy initial state for visual verification
const initialNodes: Record<string, FileSystemNode> = {
  'root': {
    id: 'root',
    name: 'src',
    type: 'directory',
    parentId: null,
    isExpanded: true
  },
  'file-1': {
    id: 'file-1',
    name: 'index.ts',
    type: 'file',
    parentId: 'root',
    content: 'console.log("Hello, AgentForge!");'
  },
  'dir-1': {
    id: 'dir-1',
    name: 'components',
    type: 'directory',
    parentId: 'root',
    isExpanded: false
  },
  'file-2': {
    id: 'file-2',
    name: 'button.tsx',
    type: 'file',
    parentId: 'dir-1',
    content: 'export const Button = () => <button>Click me</button>;'
  }
}

export const useFileStore = create<FileStoreState>((set) => ({
  nodes: initialNodes,
  selectedFileId: null,

  selectFile: (id) => set({ selectedFileId: id }),
  
  toggleDirectory: (id) => set((state) => {
    const node = state.nodes[id]
    if (node && node.type === 'directory') {
      return {
        nodes: {
          ...state.nodes,
          [id]: { ...node, isExpanded: !node.isExpanded }
        }
      }
    }
    return state
  }),

  createNode: (node) => set((state) => ({
    nodes: { ...state.nodes, [node.id]: node }
  })),

  updateFileContent: (id, content) => set((state) => {
    const node = state.nodes[id]
    if (node && node.type === 'file') {
      return {
        nodes: {
          ...state.nodes,
          [id]: { ...node, content }
        }
      }
    }
    return state
  }),

  deleteNode: (id) => set((state) => {
    const newNodes = { ...state.nodes }

    // Recursive function to delete a node and all its children
    const deleteRecursively = (nodeId: string) => {
      delete newNodes[nodeId]
      Object.values(newNodes).forEach(child => {
        if (child.parentId === nodeId) {
          deleteRecursively(child.id)
        }
      })
    }

    deleteRecursively(id)

    // If the selected file was inside the deleted subtree, clear the selection
    // so we don't leave a dangling pointer to a now-missing node.
    const selected = state.selectedFileId
    const stillExists = selected !== null && newNodes[selected] !== undefined

    return {
      nodes: newNodes,
      selectedFileId: stillExists ? selected : null,
    }
  })
}))
