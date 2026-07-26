"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import Link from "next/link"
import {
  Globe,
  Clock,
  MoreHorizontal,
  ExternalLink,
  Trash2,
  Copy,
  Plus,
} from "lucide-react"
import { cn } from "@/shared/utils/cn"

export type WorkspaceStatus = "live" | "building" | "draft" | "error"

export interface WorkspaceCardData {
  id: string
  name: string
  framework: string
  status: WorkspaceStatus
  lastEdited: string
  deployedUrl?: string
  description?: string
}

const STATUS_CONFIG: Record<WorkspaceStatus, { label: string; dot: string; badge: string }> = {
  live: {
    label: "Live",
    dot: "bg-emerald-500 animate-pulse",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  building: {
    label: "Building",
    dot: "bg-amber-500 animate-pulse",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  draft: {
    label: "Draft",
    dot: "bg-zinc-500",
    badge: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  },
  error: {
    label: "Error",
    dot: "bg-red-500",
    badge: "bg-red-500/10 text-red-400 border-red-500/20",
  },
}

const FRAMEWORK_COLORS: Record<string, string> = {
  "Next.js": "bg-zinc-800 text-zinc-100",
  "React": "bg-cyan-500/10 text-cyan-400",
  "Vue": "bg-emerald-500/10 text-emerald-400",
  "SvelteKit": "bg-orange-500/10 text-orange-400",
  "Express": "bg-zinc-500/10 text-zinc-400",
  "FastAPI": "bg-teal-500/10 text-teal-400",
}

interface WorkspaceCardProps {
  workspace: WorkspaceCardData
  index: number
}

export function WorkspaceCard({ workspace, index }: WorkspaceCardProps) {
  const status = STATUS_CONFIG[workspace.status]
  const fwColor = FRAMEWORK_COLORS[workspace.framework] ?? "bg-muted text-muted-foreground"
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: easings.smooth }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border-default bg-bg-glass backdrop-glass shadow-level-1",
        "transition-all duration-500 hover:border-brand-primary hover:-translate-y-1 hover:bg-bg-elevated",
        "hover:shadow-level-2 hover:shadow-brand-glow"
      )}
    >
      {/* Subtle hover gradient */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-primary/15 via-transparent to-transparent pointer-events-none" />

      {/* Card Header */}
      <div className="p-6 flex-1 relative z-10">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-h3 font-semibold text-text-primary truncate group-hover:text-brand-primary transition-colors">
              {workspace.name}
            </h3>
            {workspace.description && (
              <p className="mt-1 text-body text-text-secondary line-clamp-2">
                {workspace.description}
              </p>
            )}
          </div>

          {/* Menu */}
          <div className="relative shrink-0">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-accent hover:text-foreground transition-all"
              aria-label="More options"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-8 z-20 w-44 rounded-lg border border-border-default bg-bg-elevated shadow-level-2 overflow-hidden">
                  {[
                    { icon: ExternalLink, label: "Open Workspace" },
                    { icon: Copy, label: "Duplicate" },
                    { icon: Trash2, label: "Delete", danger: true },
                  ].map((action) => (
                    <button
                      key={action.label}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex w-full items-center gap-2.5 px-3 py-2 text-body transition-colors hover:bg-bg-surface",
                        action.danger ? "text-danger-text hover:text-danger-text/80" : "text-text-primary"
                      )}
                    >
                      <action.icon className="h-3.5 w-3.5" />
                      {action.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Badges row */}
        <div className="flex items-center gap-2 flex-wrap mt-3">
          <span className={cn("inline-flex items-center rounded-sm border px-2.5 py-0.5 text-caption font-semibold", fwColor)}>
            {workspace.framework}
          </span>
          <span className={cn("inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-caption font-semibold", status.badge)}>
            <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
            {status.label}
          </span>
        </div>

        {/* Deployed URL */}
        {workspace.deployedUrl && (
          <a
            href={workspace.deployedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-1.5 text-small text-text-secondary hover:text-brand-primary transition-colors group/link"
          >
            <Globe className="h-3 w-3 shrink-0" />
            <span className="truncate">{workspace.deployedUrl.replace("https://", "")}</span>
            <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-0 group-hover/link:opacity-100 transition-opacity" />
          </a>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border-default bg-bg-surface px-6 py-4 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 text-small font-medium text-text-tertiary">
          <Clock className="h-4 w-4 shrink-0" />
          {workspace.lastEdited}
        </div>
        <Link
          href={`/workspace/${workspace.id}`}
          className={cn(
            "rounded-md px-3 py-1.5 text-small font-semibold transition-all duration-200",
            "bg-brand-subtle text-brand-primary hover:bg-brand-hover hover:text-text-primary shadow-level-1",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          )}
        >
          Open →
        </Link>
      </div>
    </motion.div>
  )
}

// New Workspace card
export function NewWorkspaceCard({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: easings.smooth }}
    >
      <Link
        href="/dashboard/new"
        className={cn(
          "flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border-strong",
          "bg-bg-surface p-8 text-center h-full min-h-[220px]",
          "hover:border-brand-primary hover:bg-brand-subtle transition-all duration-500 group",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus overflow-hidden relative"
        )}
      >
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-primary/10 via-transparent to-transparent" />
        
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-border-strong bg-bg-base group-hover:border-brand-primary group-hover:bg-brand-subtle transition-all duration-500 shadow-level-1 group-hover:shadow-brand-glow group-hover:scale-110 relative z-10">
          <Plus className="h-6 w-6 text-text-tertiary group-hover:text-brand-primary transition-colors" />
        </div>
        <div className="relative z-10">
          <div className="text-body font-semibold text-text-secondary group-hover:text-text-primary transition-colors">
            Create New Workspace
          </div>
          <div className="text-small text-text-tertiary mt-1">
            Start with a prompt, template, or import
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
