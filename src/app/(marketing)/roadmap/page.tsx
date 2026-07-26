import { Metadata } from 'next'
import { Construction } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Roadmap | AgentForge',
  description: 'See what we are building next.',
}

export default function RoadmapPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 py-24 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 mb-8">
        <Construction className="h-10 w-10 text-primary" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
        Public Roadmap
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mb-10">
        We are currently finalizing our public roadmap board. Soon, you will be able to vote on upcoming features, track our progress, and suggest new capabilities for our AI agents.
      </p>
      <Link href="/">
        <Button size="lg">Return Home</Button>
      </Link>
    </div>
  )
}
