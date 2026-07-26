"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import { Bot, CheckCircle2, UserPlus, FileCode, AlertCircle } from "lucide-react"
import { cn } from "@/shared/utils/cn"

type ActivityType = "agent" | "deploy" | "collab" | "edit" | "error"

interface ActivityItem {
  id: string
  type: ActivityType
  message: string
  workspace: string
  time: string
}

const ACTIVITY: ActivityItem[] = [
  {
    id: "1",
    type: "deploy",
    message: "Deployment succeeded",
    workspace: "saas-boilerplate",
    time: "2 min ago",
  },
  {
    id: "2",
    type: "agent",
    message: "Agent completed code generation",
    workspace: "api-gateway",
    time: "18 min ago",
  },
  {
    id: "3",
    type: "edit",
    message: "Updated auth middleware",
    workspace: "api-gateway",
    time: "45 min ago",
  },
  {
    id: "4",
    type: "collab",
    message: "alex@example.com joined workspace",
    workspace: "dashboard-ui",
    time: "2 hr ago",
  },
  {
    id: "5",
    type: "agent",
    message: "Planning phase complete — 12 tasks queued",
    workspace: "dashboard-ui",
    time: "3 hr ago",
  },
  {
    id: "6",
    type: "error",
    message: "Build failed: missing environment variable",
    workspace: "landing-v2",
    time: "5 hr ago",
  },
]

const TYPE_CONFIG: Record<ActivityType, { icon: React.ElementType; iconClass: string; bg: string }> = {
  agent: { icon: Bot, iconClass: "text-brand-primary", bg: "bg-brand-subtle border border-brand-primary/10" },
  deploy: { icon: CheckCircle2, iconClass: "text-success-primary", bg: "bg-success-primary/10 border border-success-primary/10" },
  collab: { icon: UserPlus, iconClass: "text-brand-primary", bg: "bg-brand-subtle border border-brand-primary/10" },
  edit: { icon: FileCode, iconClass: "text-text-secondary", bg: "bg-bg-surface border border-border-subtle" },
  error: { icon: AlertCircle, iconClass: "text-danger-text", bg: "bg-danger-bg border border-danger-text/20" },
}



export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: easings.smooth }}
      className="rounded-xl border border-border-default bg-bg-glass backdrop-glass shadow-level-1 overflow-hidden flex flex-col h-full"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-border-default bg-bg-surface">
        <h2 className="text-body font-semibold text-text-primary">Recent Activity</h2>
        <button className="text-small font-medium text-text-tertiary hover:text-text-primary transition-colors">
          View all
        </button>
      </div>

      <div className="divide-y divide-border-subtle flex-1 overflow-y-auto">
        {ACTIVITY.map((item, i) => {
          const config = TYPE_CONFIG[item.type]
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
              className="flex items-start gap-3.5 px-5 py-3.5 hover:bg-bg-elevated transition-colors"
            >
              <div className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg shadow-level-1", config.bg)}>
                <config.icon className={cn("h-3.5 w-3.5", config.iconClass)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-body text-text-primary leading-snug">
                  {item.message}
                </p>
                <p className="text-small text-text-secondary mt-0.5 truncate">
                  {item.workspace}
                </p>
              </div>
              <span className="shrink-0 text-small text-text-tertiary mt-0.5">{item.time}</span>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
