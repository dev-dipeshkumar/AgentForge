import { Metadata } from 'next'
import { Search, ChevronRight, Book, Terminal, Settings, Rocket, Key } from "lucide-react"
import { Button } from "@/shared/ui/button"

export const metadata: Metadata = {
  title: 'Documentation | AgentForge',
  description: 'Learn how to build, deploy, and scale applications with AgentForge.',
}

const navigation = [
  {
    title: 'Getting Started',
    links: [
      { name: 'Introduction', href: '#' },
      { name: 'Installation', href: '#' },
      { name: 'Quickstart Guide', href: '#' },
    ]
  },
  {
    title: 'Core Concepts',
    links: [
      { name: 'Multi-Agent Architecture', href: '#' },
      { name: 'Planning Engine', href: '#' },
      { name: 'WebContainers', href: '#' },
    ]
  },
  {
    title: 'Guides',
    links: [
      { name: 'Create Workspace', href: '#' },
      { name: 'Generate Project', href: '#' },
      { name: 'Deploy', href: '#' },
      { name: 'Authentication', href: '#' },
    ]
  },
  {
    title: 'Reference',
    links: [
      { name: 'API Reference', href: '#' },
      { name: 'Billing', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Troubleshooting', href: '#' },
      { name: 'Best Practices', href: '#' },
    ]
  },
]

export default function DocsPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="hidden lg:block w-72 border-r border-border/40 bg-background/50 backdrop-blur-xl">
        <div className="sticky top-0 p-6">
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documentation..."
              className="w-full bg-background/50 border border-border/40 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
          <nav className="space-y-8">
            {navigation.map((section) => (
              <div key={section.title}>
                <h4 className="font-semibold text-foreground mb-3">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors block py-1">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 py-12 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
            Documentation
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Everything you need to build, deploy, and scale with AgentForge. From fundamental concepts to advanced API integrations.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            <div className="p-6 rounded-2xl border border-border/40 bg-background/40 hover:bg-background/60 transition-colors cursor-pointer group">
              <Rocket className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Quickstart</h3>
              <p className="text-sm text-muted-foreground">Get up and running with your first AI-generated project in under 5 minutes.</p>
            </div>
            <div className="p-6 rounded-2xl border border-border/40 bg-background/40 hover:bg-background/60 transition-colors cursor-pointer group">
              <Book className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Architecture</h3>
              <p className="text-sm text-muted-foreground">Understand how our multi-agent planning engine coordinates to write code.</p>
            </div>
            <div className="p-6 rounded-2xl border border-border/40 bg-background/40 hover:bg-background/60 transition-colors cursor-pointer group">
              <Terminal className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">WebContainers</h3>
              <p className="text-sm text-muted-foreground">Learn how to configure and interact with the in-browser Node.js runtime.</p>
            </div>
            <div className="p-6 rounded-2xl border border-border/40 bg-background/40 hover:bg-background/60 transition-colors cursor-pointer group">
              <Key className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">API Reference</h3>
              <p className="text-sm text-muted-foreground">Integrate AgentForge capabilities directly into your own applications.</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <h2>Introduction</h2>
            <p>
              AgentForge is an AI-native software development platform. Instead of writing code line-by-line, you describe your product requirements in natural language. Our system orchestrates specialized agents—Product Managers, Architects, Coders, and Reviewers—to plan, build, and deploy the application for you.
            </p>
            <p>
              Under the hood, AgentForge utilizes <strong>WebContainers</strong> to run a full Node.js environment directly within your browser. This means the AI can write code, install dependencies, and run a development server all without requiring you to set up a local environment.
            </p>
            <hr className="my-8 border-border/40" />
            <div className="flex justify-between items-center">
              <span />
              <Button variant="outline" className="gap-2">
                Next: Installation <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
