import { WorkspaceShell } from "@/features/workspace/components/workspace-shell"

interface WorkspacePageProps {
  params: {
    projectId: string
  }
}

export default function WorkspacePage({ params }: WorkspacePageProps) {
  return (
    <WorkspaceShell projectId={params.projectId} />
  )
}
