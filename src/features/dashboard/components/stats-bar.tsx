"use client"

import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import { Cpu, Rocket, FolderOpen, ArrowUpRight } from "lucide-react"
import { cn } from "@/shared/utils/cn"

const stats = [
  {
    label: "Active Workspaces",
    value: "6",
    change: "+2 this week",
    positive: true,
    icon: FolderOpen,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    glow: "hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]",
  },
  {
    label: "AI Generations",
    value: "248",
    change: "of 500 monthly",
    positive: true,
    icon: Cpu,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    glow: "hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
  },
  {
    label: "Deployments",
    value: "14",
    change: "+3 this month",
    positive: true,
    icon: Rocket,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    glow: "hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
  },
  {
    label: "Current Plan",
    value: "Pro",
    change: "Renews Aug 26",
    positive: null,
    icon: ArrowUpRight,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    glow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
    cta: { label: "Upgrade", href: "/pricing" },
  },
]

export function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08, ease: easings.smooth }}
          className={cn(
            "group relative overflow-hidden rounded-xl border border-border-default bg-bg-surface p-6 shadow-level-1",
            "transition-all duration-300 cursor-default",
            stat.glow,
            "hover:-translate-y-1 hover:border-border-strong hover:bg-bg-elevated hover:shadow-level-2"
          )}
        >
          {/* Subtle gradient overlay */}
          <div className={cn("absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-10 bg-gradient-to-br from-transparent to-current", stat.color)} />
          
          {/* Large faded icon in background */}
          <stat.icon className={cn("absolute -right-2 -top-2 h-20 w-20 opacity-5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12", stat.color)} />

          <div className="relative flex items-center justify-between mb-4">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle", stat.bg)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
            {stat.cta && (
              <a
                href={stat.cta.href}
                className="text-small font-medium text-brand-primary hover:text-brand-hover transition-colors"
              >
                {stat.cta.label} →
              </a>
            )}
          </div>
          <div className="relative">
            <div className="text-h1 font-bold tracking-tight text-text-primary mb-1">
              {stat.value}
            </div>
            <div className="text-body text-text-secondary font-medium">{stat.label}</div>
          </div>
          <div
            className={cn(
              "mt-1.5 text-small font-medium",
              stat.positive === true
                ? "text-success-primary"
                : stat.positive === false
                ? "text-danger-text"
                : "text-text-tertiary"
            )}
          >
            {stat.change}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
