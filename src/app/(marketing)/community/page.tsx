import { Metadata } from 'next'
import { Users2 } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Community | AgentForge',
  description: 'Join the AgentForge developer community.',
}

export default function CommunityPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 py-24 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 mb-8">
        <Users2 className="h-10 w-10 text-primary" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
        Community Hub
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mb-10">
        We are building a dedicated space for AgentForge developers to share custom agents, discuss prompt engineering strategies, and showcase projects. Stay tuned.
      </p>
      <Link href="/">
        <Button size="lg">Return Home</Button>
      </Link>
    </div>
  )
}
