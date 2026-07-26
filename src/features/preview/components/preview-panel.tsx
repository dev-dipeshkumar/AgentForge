"use client"

import * as React from "react"
import { RefreshCw, ExternalLink, Globe, MonitorPlay } from "lucide-react"
import { usePreviewStore } from "../stores/preview-store"
import { cn } from "@/shared/utils/cn"

export function PreviewPanel() {
  const previewUrl = usePreviewStore((s) => s.previewUrl)
  const iframeRef = React.useRef<HTMLIFrameElement>(null)
  const [iframeKey, setIframeKey] = React.useState(0)

  const handleRefresh = () => {
    setIframeKey((prev) => prev + 1)
  }

  const handleOpenExternal = () => {
    if (previewUrl) window.open(previewUrl, "_blank")
  }

  if (!previewUrl) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-bg-surface p-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-elevated border border-border-default text-text-secondary">
          <MonitorPlay className="h-8 w-8" />
        </div>
        <div>
          <h3 className="text-h3 font-semibold text-text-primary">Preview Not Available</h3>
          <p className="mt-2 text-body text-text-secondary max-w-sm mx-auto leading-relaxed">
            Start the development server in the terminal (e.g. <kbd className="px-1.5 py-0.5 rounded bg-bg-elevated border border-border-default text-caption font-mono">npm run dev</kbd>) to view your application here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-bg-surface">
      {/* Browser Chrome (Address Bar) */}
      <div className="flex h-10 flex-shrink-0 items-center gap-2 border-b border-border-default px-3 bg-bg-elevated">
        {/* Window controls (fake) */}
        <div className="flex gap-1.5 mr-2">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/20 border border-red-400/50" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-400/20 border border-amber-400/50" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/20 border border-emerald-400/50" />
        </div>

        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="flex h-6 w-6 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-surface hover:text-text-primary"
          title="Refresh preview"
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </button>

        {/* Address Bar */}
        <div className="flex h-6 flex-1 items-center gap-2 rounded-md border border-border-default bg-bg-surface px-2 text-caption text-text-primary transition-colors focus-within:border-brand-primary/50">
          <Globe className="h-3.5 w-3.5 text-text-secondary flex-shrink-0" />
          <input
            type="text"
            readOnly
            value={previewUrl}
            className="flex-1 bg-transparent outline-none truncate"
          />
        </div>

        {/* Open External */}
        <button
          onClick={handleOpenExternal}
          className="flex h-6 w-6 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-surface hover:text-brand-primary"
          title="Open in new tab"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Iframe content */}
      <div className="flex-1 bg-white relative">
        <iframe
          key={iframeKey}
          ref={iframeRef}
          src={previewUrl}
          title="Preview"
          className="absolute inset-0 h-full w-full border-none bg-white"
          allow="cross-origin-isolated"
        />
      </div>
    </div>
  )
}
