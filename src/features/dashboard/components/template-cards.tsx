"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { TEMPLATES } from "@/features/templates/template-registry"

export function TemplateCards() {
  const router = useRouter()

  const handleTemplateClick = (templateId: string) => {
    // Generate a new project ID for the template instance
    const projectId = `project-${Math.random().toString(36).slice(2, 8)}`
    router.push(`/workspace/${projectId}?template=${templateId}`)
  }

  return (
    <div className="mt-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-4"
      >
        <h2 className="text-h3 font-semibold text-text-primary">Start from Template</h2>
        <p className="text-caption text-text-secondary">Instantly provision a new workspace with a pre-configured codebase.</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((template, i) => (
          <motion.button
            key={template.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            onClick={() => handleTemplateClick(template.id)}
            className="group flex flex-col text-left h-full rounded-2xl border border-border-default bg-bg-surface p-5 transition-all hover:border-brand-primary/50 hover:shadow-level-2 hover:-translate-y-0.5"
          >
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${template.color} text-lg font-bold shadow-sm`}>
              {template.icon}
            </div>
            <h3 className="text-body font-semibold text-text-primary group-hover:text-brand-primary transition-colors">
              {template.name}
            </h3>
            <p className="mt-2 text-caption text-text-secondary line-clamp-2">
              {template.description}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
