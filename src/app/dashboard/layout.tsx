"use client"

import * as React from "react"
import { Sidebar } from "@/features/dashboard/components/sidebar"
import { Topbar } from "@/features/dashboard/components/topbar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Topbar
          breadcrumbs={[{ label: "AgentForge" }, { label: "Dashboard" }]}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
