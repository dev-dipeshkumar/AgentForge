"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { Bell, Moon, Search, Sun, ChevronRight } from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { CommandPalette } from "./command-palette"
import { hoverScale } from "@/shared/animations"

interface TopbarProps {
  title?: string
  breadcrumbs?: { label: string; href?: string }[]
}

export function Topbar({ title = "Dashboard", breadcrumbs }: TopbarProps) {
  const { theme, setTheme } = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)

  // ⌘K shortcut handled by CommandPalette component

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border-default bg-bg-glass backdrop-glass px-6 z-30 relative">
      {/* Left — Breadcrumbs / Title */}
      <div className="flex items-center gap-2 text-body">
        {breadcrumbs ? (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <ChevronRight className="h-4 w-4 text-text-tertiary shrink-0" />
                )}
                <span
                  className={cn(
                    "transition-colors duration-200",
                    i === breadcrumbs.length - 1
                      ? "font-semibold text-text-primary"
                      : "font-medium text-text-secondary hover:text-text-primary cursor-pointer"
                  )}
                >
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>
        ) : (
          <h1 className="font-semibold text-h3 text-text-primary">{title}</h1>
        )}
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <motion.button
          {...hoverScale}
          onClick={() => setSearchOpen(true)}
          className={cn(
            "flex items-center gap-2 rounded-lg border border-border-default bg-bg-surface",
            "px-3 py-1.5 text-body text-text-secondary shadow-level-1",
            "hover:bg-bg-elevated hover:text-text-primary hover:border-border-strong transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          )}
          aria-label="Search (Ctrl+K)"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Search...</span>
          <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-border-strong bg-bg-base px-1.5 font-mono text-small text-text-tertiary">
            <span>⌘</span>K
          </kbd>
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <motion.button
            {...hoverScale}
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-lg border border-transparent",
              "text-text-secondary hover:bg-bg-elevated hover:border-border-default hover:text-text-primary transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
            )}
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand-primary border border-bg-surface" />
          </motion.button>
        </div>

        {/* Theme Toggle */}
        <motion.button
          {...hoverScale}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg border border-transparent",
            "text-text-secondary hover:bg-bg-elevated hover:border-border-default hover:text-text-primary transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          )}
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </motion.button>

        {/* Avatar */}
        <motion.button
          {...hoverScale}
          className="flex h-10 w-10 ml-2 items-center justify-center rounded-full bg-brand-primary text-text-primary text-caption font-bold cursor-pointer ring-2 ring-transparent hover:ring-brand-glow shadow-brand-glow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          aria-label="User menu"
        >
          JD
        </motion.button>
      </div>

      {/* Search Modal */}
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
