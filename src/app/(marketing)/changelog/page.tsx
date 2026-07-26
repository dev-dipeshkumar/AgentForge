import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Changelog | AgentForge',
  description: 'New updates and improvements to AgentForge.',
}

const releases = [
  {
    version: 'v1.0 Beta',
    date: 'July 25, 2026',
    title: 'The AI Multi-Agent Engine',
    description: 'We are thrilled to announce the open beta of AgentForge. This release introduces our core multi-agent architecture and in-browser WebContainer runtime.',
    features: [
      'Multi-Agent Planning Engine (Architect, Coder, Reviewer)',
      'Instant WebContainer instantiation for Node.js projects',
      'GitHub integration for importing/exporting repositories',
      'Dark mode by default',
      'Basic workspace dashboard',
    ],
    fixes: [
      'Improved terminal startup latency',
      'Resolved intermittent websocket disconnections during long generations',
    ]
  },
  {
    version: 'v0.9.5 Alpha',
    date: 'June 12, 2026',
    title: 'Performance & Auth',
    description: 'A major infrastructure update preparing for our public beta.',
    features: [
      'Implemented secure JWT-based authentication',
      'Added support for custom environment variables in workspaces',
      'Introduced rate-limiting and quota tracking',
    ],
    fixes: [
      'Fixed memory leak in the language server process',
      'Corrected layout shift on mobile viewports',
    ]
  }
]

export default function ChangelogPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-h1 font-bold tracking-tight sm:text-hero text-text-primary">
            Changelog
          </h1>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            Stay up to date with the latest features, fixes, and improvements.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="space-y-16">
            {releases.map((release) => (
              <div key={release.version} className="relative pl-8 sm:pl-32 py-6 group">
                {/* Timeline line */}
                <div className="hidden sm:block absolute left-10 top-0 bottom-0 w-px bg-border-default group-last:bottom-auto group-last:h-full" />
                
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-8 top-8 h-4 w-4 rounded-full bg-bg-base border border-brand-primary items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                </div>

                <div className="sm:hidden mb-4 flex items-center gap-4">
                  <div className="flex h-4 w-4 rounded-full bg-bg-base border border-brand-primary items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                  </div>
                  <time className="text-body font-semibold text-text-secondary">{release.date}</time>
                </div>

                <div className="hidden sm:block absolute left-0 top-8 w-24 text-right">
                  <time className="text-body font-semibold text-text-secondary">{release.date}</time>
                </div>

                <div className="bg-bg-glass backdrop-glass rounded-2xl border border-border-default p-8 shadow-level-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <h2 className="text-h2 font-bold text-text-primary">{release.title}</h2>
                    <span className="inline-flex items-center rounded-full bg-brand-subtle px-3 py-1 text-caption font-medium text-brand-primary ring-1 ring-inset ring-brand-primary/20">
                      {release.version}
                    </span>
                  </div>
                  
                  <p className="text-body text-text-secondary mb-8">
                    {release.description}
                  </p>

                  {release.features.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-caption font-semibold text-text-primary mb-4 uppercase tracking-wider">New Features</h3>
                      <ul className="space-y-2">
                        {release.features.map((feature, i) => (
                          <li key={i} className="flex gap-3 text-text-secondary text-body">
                            <span className="text-brand-primary mt-1">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {release.fixes.length > 0 && (
                    <div>
                      <h3 className="text-caption font-semibold text-text-primary mb-4 uppercase tracking-wider">Bug Fixes</h3>
                      <ul className="space-y-2">
                        {release.fixes.map((fix, i) => (
                          <li key={i} className="flex gap-3 text-text-secondary text-body">
                            <span className="text-emerald-500 mt-1">•</span>
                            {fix}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
