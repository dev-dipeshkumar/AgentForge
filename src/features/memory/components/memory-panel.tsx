"use client"

import * as React from "react"
import { Brain, Plus, Trash2, CheckCircle2, Circle } from "lucide-react"
import { useMemoryStore } from "../stores/memory-store"
import { cn } from "@/shared/utils/cn"

export function MemoryPanel() {
  const { globalContext, rules, setGlobalContext, addRule, toggleRule, deleteRule } = useMemoryStore()
  const [newRule, setNewRule] = React.useState("")

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRule.trim()) return
    addRule(newRule.trim())
    setNewRule("")
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto p-4 bg-bg-surface space-y-6">
      
      {/* Global Context Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-caption font-semibold tracking-wider text-text-secondary uppercase">
          <Brain className="h-4 w-4" /> Global Context
        </div>
        <p className="text-caption text-text-secondary leading-relaxed">
          Provide high-level context about the project. Agents will keep this in mind for all tasks.
        </p>
        <textarea
          value={globalContext}
          onChange={(e) => setGlobalContext(e.target.value)}
          placeholder="e.g. This is a B2B SaaS application for dentists..."
          rows={3}
          className="w-full resize-none rounded-xl border border-border-default bg-bg-elevated p-3 text-caption text-text-primary outline-none transition-colors focus:border-brand-primary/50 focus:bg-bg-glass"
        />
      </section>

      <hr className="border-border-default" />

      {/* Project Rules Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-caption font-semibold tracking-wider text-text-secondary uppercase">
            Project Rules
          </div>
          <span className="text-caption text-text-secondary bg-bg-elevated px-2 py-0.5 rounded-full">
            {rules.filter(r => r.isActive).length} active
          </span>
        </div>
        <p className="text-caption text-text-secondary leading-relaxed">
          Define strict architectural, stylistic, or behavioral rules. Uncheck a rule to temporarily disable it.
        </p>

        {/* Rule List */}
        <ul className="space-y-2">
          {rules.map((rule) => (
            <li
              key={rule.id}
              className={cn(
                "group flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors",
                rule.isActive
                  ? "border-brand-primary/30 bg-brand-subtle"
                  : "border-border-default bg-bg-glass opacity-60"
              )}
            >
              <button
                type="button"
                onClick={() => toggleRule(rule.id)}
                className="mt-0.5 flex-shrink-0 text-brand-primary transition-colors hover:text-brand-hover"
              >
                {rule.isActive ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4 text-text-secondary" />
                )}
              </button>
              <p className={cn(
                "flex-1 text-caption",
                rule.isActive ? "text-text-primary" : "text-text-secondary line-through"
              )}>
                {rule.content}
              </p>
              <button
                type="button"
                onClick={() => deleteRule(rule.id)}
                className="flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100 text-text-secondary hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>

        {/* Add Rule Form */}
        <form onSubmit={handleAddRule} className="relative mt-2 flex items-center">
          <input
            type="text"
            value={newRule}
            onChange={(e) => setNewRule(e.target.value)}
            placeholder="Add a new rule..."
            className="w-full rounded-xl border border-border-default bg-bg-elevated py-2 pl-3 pr-10 text-caption text-text-primary outline-none transition-colors focus:border-brand-primary/50"
          />
          <button
            type="submit"
            disabled={!newRule.trim()}
            className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-lg bg-brand-primary text-white disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </form>
      </section>
    </div>
  )
}
