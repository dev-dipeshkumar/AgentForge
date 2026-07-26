import { Metadata } from "next"
import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview"

export const metadata: Metadata = {
  title: "Dashboard | AgentForge",
  description: "Manage your AI workspaces and projects.",
}

export default function DashboardPage() {
  return <DashboardOverview />
}
