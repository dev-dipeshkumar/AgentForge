import { Metadata } from 'next'
import { Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Search | AgentForge',
  description: 'Search across AgentForge documentation, blog, and features.',
}

export default function SearchPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 py-24 w-full">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-8 text-center">
          What are you looking for?
        </h1>
        <div className="relative mb-8 shadow-2xl">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search documentation, blog, and features..."
            className="w-full bg-background/50 backdrop-blur-xl border border-border/40 rounded-full pl-16 pr-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            autoFocus
          />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Try searching for "Multi-Agent Engine", "WebContainers", or "Billing".
        </p>
      </div>
    </div>
  )
}
