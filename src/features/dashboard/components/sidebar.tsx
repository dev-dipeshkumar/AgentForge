"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { easings } from "@/shared/animations"
import {
  Zap,
  LayoutDashboard,
  FolderOpen,
  Bot,
  Rocket,
  Settings,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  BookOpen,
  GitBranch,
  ArrowUpRight,
  Plus
} from "lucide-react"
import { useSettingsStore } from "@/features/settings/stores/settings-store"
import { SettingsModal } from "@/features/settings/components/settings-modal"
import { cn } from "@/shared/utils/cn"

const mainNav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", href: "/dashboard/projects", icon: FolderOpen },
  { name: "Agents", href: "/dashboard/agents", icon: Bot },
  { name: "Deployments", href: "/dashboard/deployments", icon: Rocket },
]

const secondaryNav = [
  { name: "Documentation", href: "/docs", icon: BookOpen },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Help & Support", href: "/contact", icon: HelpCircle },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const setModalOpen = useSettingsStore((s) => s.setModalOpen)

  const NavItem = ({
    item,
  }: {
    item: { name: string; href: string; icon: React.ElementType }
  }) => {
    const isActive = pathname === item.href
    return (
      <Link
        href={item.href}
        title={collapsed ? item.name : undefined}
        className={cn(
          "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-body font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
          isActive
            ? "bg-bg-elevated text-brand-primary shadow-level-1"
            : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
        )}
      >
        <item.icon
          className={cn(
            "h-5 w-5 shrink-0 transition-colors",
            isActive ? "text-brand-primary" : "text-text-tertiary group-hover:text-text-secondary"
          )}
        />
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2, ease: easings.smooth }}
              className="overflow-hidden whitespace-nowrap"
            >
              {item.name}
            </motion.span>
          )}
        </AnimatePresence>
        {isActive && (
          <motion.div
            layoutId="active-nav"
            className="absolute right-2 h-1.5 w-1.5 rounded-full bg-brand-primary"
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          />
        )}
      </Link>
    )
  }

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
      className={cn(
        "relative flex h-full flex-col border-r border-border-default",
        "bg-bg-glass backdrop-glass",
        "overflow-hidden shrink-0 z-40"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-border-default px-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-lg p-1"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-text-primary shadow-brand-glow transition-transform group-hover:scale-105">
            <Zap className="h-5 w-5" />
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2, ease: easings.smooth }}
                className="overflow-hidden whitespace-nowrap text-h3 font-bold tracking-tight text-text-primary"
              >
                AgentForge
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* New Workspace Button */}
      <div className="px-3 pt-4 pb-2">
        <Link
          href="/dashboard/new"
          title={collapsed ? "New Workspace" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-lg border border-dashed border-border-strong bg-bg-surface px-3 py-2.5",
            "text-body font-medium text-text-primary transition-all duration-200",
            "hover:bg-bg-elevated hover:border-brand-primary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus shadow-level-1"
          )}
        >
          <Plus className="h-4 w-4 shrink-0 text-brand-primary" />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap"
              >
                New Workspace
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1" aria-label="Main navigation">
        {!collapsed && (
          <p className="mb-2 mt-2 px-3 text-small font-semibold text-text-tertiary">
            MAIN
          </p>
        )}
        {mainNav.map((item) => (
          <NavItem key={item.href} item={item} />
        ))}

        <div className="my-4 border-t border-border-default" />

        <nav className="mt-8 space-y-1">
          {secondaryNav.map((item) => {
            if (item.name === "Settings") {
              return (
                <button
                  key={item.name}
                  onClick={() => setModalOpen(true)}
                  title={collapsed ? item.name : undefined}
                  className={cn(
                    "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-body font-medium transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
                    "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0 text-text-tertiary transition-colors group-hover:text-text-secondary" />
                  <AnimatePresence initial={false}>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="truncate"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )
            }
            return <NavItem key={item.name} item={item} />
          })}
        </nav>
        {/* Virality Hooks */}
        <div className="mt-8 space-y-2 px-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-between rounded-lg border border-border-default bg-bg-surface px-3 py-2 text-caption font-medium text-text-secondary transition-colors hover:border-text-tertiary hover:text-text-primary",
              collapsed && "justify-center"
            )}
            title={collapsed ? "Star on GitHub" : undefined}
          >
            <span className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              {!collapsed && <span>Star on GitHub</span>}
            </span>
            {!collapsed && <ArrowUpRight className="h-3 w-3 opacity-50" />}
          </a>
          
          <a
            href="https://producthunt.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-between rounded-lg border border-[#DA552F]/20 bg-[#DA552F]/10 px-3 py-2 text-caption font-medium text-[#DA552F] transition-colors hover:bg-[#DA552F]/20",
              collapsed && "justify-center"
            )}
            title={collapsed ? "Upvote on Product Hunt" : undefined}
          >
            <span className="flex items-center gap-2">
              <span className="font-bold flex h-4 w-4 items-center justify-center rounded-full bg-[#DA552F] text-[9px] text-white">P</span>
              {!collapsed && <span>Product Hunt</span>}
            </span>
            {!collapsed && <ArrowUpRight className="h-3 w-3 opacity-50" />}
          </a>
        </div>

      </nav>

      {/* User Section */}
      <div className="border-t border-border-default p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-bg-surface cursor-pointer",
            collapsed && "justify-center"
          )}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary text-text-primary text-caption font-bold">
            JD
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="whitespace-nowrap text-body font-medium text-text-primary">
                  Jane Doe
                </div>
                <div className="whitespace-nowrap text-small text-text-secondary flex items-center gap-1.5 mt-0.5">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-success-primary" />
                  Pro Plan
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
        
      {/* Settings Modal */}
      <SettingsModal />

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={cn(
          "absolute -right-3 top-20 z-50 flex h-6 w-6 items-center justify-center rounded-full",
          "border border-border-default bg-bg-surface shadow-level-2",
          "text-text-secondary hover:text-text-primary hover:border-brand-primary hover:shadow-brand-glow",
          "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        )}
      >
        {collapsed ? (
          <ChevronRight className="h-3.5 w-3.5" />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5" />
        )}
      </button>
    </motion.aside>
  )
}
