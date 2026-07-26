"use client"

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { X, Download, CloudUpload, Loader2 } from "lucide-react"
import JSZip from "jszip"
import { useFileStore } from "@/features/workspace/stores/file-store"
import { cn } from "@/shared/utils/cn"

interface DeployModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: string
}

export function DeployModal({ isOpen, onClose, projectId }: DeployModalProps) {
  const nodes = useFileStore((s) => s.nodes)
  const [isExporting, setIsExporting] = React.useState(false)

  const handleExportZip = async () => {
    setIsExporting(true)
    try {
      const zip = new JSZip()

      // Add all files to the ZIP
      Object.values(nodes).forEach((node) => {
        if (node.type === "file" && node.content !== undefined) {
          zip.file(node.id, node.content)
        }
      })

      // Generate the ZIP file
      const blob = await zip.generateAsync({ type: "blob" })

      // Trigger download
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${projectId}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      onClose()
    } catch (error) {
      console.error("Failed to export ZIP:", error)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] rounded-2xl border border-border-default bg-bg-surface p-6 shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-h3 font-semibold text-text-primary">
              Deploy & Export
            </Dialog.Title>
            <Dialog.Close className="rounded-md p-1 text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary">
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          <Dialog.Description className="mt-2 text-body text-text-secondary">
            Take your AI-generated codebase out of the browser. Download it locally or deploy it to a cloud provider.
          </Dialog.Description>

          <div className="mt-6 flex flex-col gap-3">
            
            {/* Export ZIP Option */}
            <button
              onClick={handleExportZip}
              disabled={isExporting}
              className={cn(
                "group flex w-full items-center gap-4 rounded-xl border border-border-default bg-bg-elevated p-4 text-left transition-all hover:border-brand-primary/50 hover:bg-bg-glass disabled:opacity-50 disabled:cursor-not-allowed",
              )}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                {isExporting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <h4 className="text-body font-semibold text-text-primary">Download ZIP</h4>
                <p className="text-caption text-text-secondary">Export the full project source code to your machine.</p>
              </div>
            </button>

            {/* Vercel Option (Placeholder) */}
            <div className="group flex w-full items-center gap-4 rounded-xl border border-border-default bg-bg-elevated p-4 text-left opacity-60">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-text-primary text-bg-base">
                <svg viewBox="0 0 76 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current">
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-body font-semibold text-text-primary">Deploy to Vercel</h4>
                  <span className="rounded-full bg-border-default px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">Coming Soon</span>
                </div>
                <p className="text-caption text-text-secondary">One-click deployment to Vercel infrastructure.</p>
              </div>
            </div>

            {/* Netlify Option (Placeholder) */}
            <div className="group flex w-full items-center gap-4 rounded-xl border border-border-default bg-bg-elevated p-4 text-left opacity-60">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#00C7B7] text-white">
                <CloudUpload className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-body font-semibold text-text-primary">Deploy to Netlify</h4>
                  <span className="rounded-full bg-border-default px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-text-secondary">Coming Soon</span>
                </div>
                <p className="text-caption text-text-secondary">Push directly to Netlify Edge network.</p>
              </div>
            </div>

          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
