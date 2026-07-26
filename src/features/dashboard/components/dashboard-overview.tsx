"use client"

import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import { StatsBar } from "./stats-bar"
import { QuickPrompt } from "./quick-prompt"
import { WorkspaceCard, NewWorkspaceCard, type WorkspaceCardData } from "./workspace-card"
import { RecentActivity } from "./recent-activity"
import { TemplateCards } from "./template-cards"

const WORKSPACES: WorkspaceCardData[] = [
  {
    id: "ws-001",
    name: "saas-boilerplate",
    framework: "Next.js",
    status: "live",
    lastEdited: "2 min ago",
    deployedUrl: "https://saas-boilerplate.vercel.app",
    description: "Full-stack SaaS starter with auth, billing, and dashboard.",
  },
  {
    id: "ws-002",
    name: "api-gateway",
    framework: "Express",
    status: "building",
    lastEdited: "18 min ago",
    description: "REST API with JWT auth, rate limiting, and Redis cache.",
  },
  {
    id: "ws-003",
    name: "dashboard-ui",
    framework: "React",
    status: "draft",
    lastEdited: "2 hr ago",
    description: "Analytics dashboard with Recharts and real-time data.",
  },
  {
    id: "ws-004",
    name: "landing-v2",
    framework: "Next.js",
    status: "error",
    lastEdited: "5 hr ago",
    description: "Marketing site redesign with Framer Motion animations.",
  },
  {
    id: "ws-005",
    name: "mobile-app-backend",
    framework: "FastAPI",
    status: "live",
    lastEdited: "1 day ago",
    deployedUrl: "https://api.mobileapp.io",
    description: "Python backend serving a React Native mobile application.",
  },
  {
    id: "ws-006",
    name: "component-library",
    framework: "React",
    status: "draft",
    lastEdited: "3 days ago",
    description: "Internal design system and reusable component library.",
  },
]

const getGreeting = () => {
  const h = new Date().getHours()
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  return "Good evening"
}

export function DashboardOverview() {
  return (
    <div className="relative min-h-full">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-primary/5 blur-[120px]" />
        <div className="absolute top-1/2 -left-20 h-[300px] w-[300px] rounded-full bg-brand-primary/5 blur-[100px]" />
      </div>

      <div className="relative px-6 py-8 space-y-8 max-w-7xl mx-auto">

        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easings.smooth }}
        >
          <h1 className="text-h2 font-bold text-text-primary">
            {getGreeting()}, Jane 👋
          </h1>
          <p className="mt-1 text-body text-text-secondary">
            You have{" "}
            <span className="font-medium text-text-primary">6 active workspaces</span> and{" "}
            <span className="font-medium text-danger-text">1 deployment error</span> that needs attention.
          </p>
        </motion.div>

        {/* Stats */}
        <StatsBar />

        {/* Quick Prompt */}
        <QuickPrompt />

        {/* Templates Section */}
        <TemplateCards />

        {/* Workspaces Section */}
        <div className="mt-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex items-center justify-between mb-5"
          >
            <h2 className="text-h3 font-semibold text-text-primary">
              Your Workspaces
              <span className="ml-2 rounded-full border border-border-subtle bg-bg-surface px-2 py-0.5 text-small font-medium text-text-secondary shadow-level-1">
                {WORKSPACES.length}
              </span>
            </h2>
            <div className="flex items-center gap-3">
              <button className="text-small font-medium text-text-tertiary hover:text-text-primary transition-colors">
                Sort by: Recent
              </button>
              <button className="text-small font-medium text-text-tertiary hover:text-brand-primary transition-colors">
                View all →
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {WORKSPACES.map((ws, i) => (
              <WorkspaceCard key={ws.id} workspace={ws} index={i} />
            ))}
            <NewWorkspaceCard index={WORKSPACES.length} />
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </div>
    </div>
  )
}
