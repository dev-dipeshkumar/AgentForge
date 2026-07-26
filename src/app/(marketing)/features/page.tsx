import { Metadata } from 'next'
import { Brain, Code2, Play, Box, Zap, ShieldCheck, GitBranch, Terminal } from "lucide-react"

export const metadata: Metadata = {
  title: 'Features | AgentForge',
  description: 'Explore the powerful multi-agent architecture and built-in deployment tools of AgentForge.',
}

const features = [
  {
    name: 'Multi-Agent Development',
    description: 'AgentForge orchestrates specialized agents—a Product Manager, Architect, Coder, and Reviewer—that work in tandem to understand requirements, plan architecture, and write production-ready code.',
    icon: Brain,
  },
  {
    name: 'AI Planning Engine',
    description: 'Before writing a single line of code, our Planning Engine breaks down your prompt into structured tasks, architectural decisions, and dependency graphs to ensure deterministic outcomes.',
    icon: GitBranch,
  },
  {
    name: 'Intelligent Code Generation',
    description: 'Powered by industry-leading LLMs, AgentForge generates entire codebases, complete with tests, robust error handling, and scalable patterns tailored to your tech stack.',
    icon: Code2,
  },
  {
    name: 'Live Browser Preview',
    description: 'See your application come to life instantly. AgentForge features a built-in browser preview that hot-reloads as the agents write and iterate on your code.',
    icon: Play,
  },
  {
    name: 'WebContainers Runtime',
    description: 'Run Node.js environments directly in your browser. No local setup required. AgentForge securely executes your application within an isolated, instant WebContainer.',
    icon: Box,
  },
  {
    name: 'Built-in Deployment',
    description: 'Go from prompt to production in one click. AgentForge integrates seamlessly with leading hosting providers to deploy your applications globally.',
    icon: Zap,
  },
  {
    name: 'Enterprise Security',
    description: 'Your code and data are secured with end-to-end encryption. Enterprise plans offer isolated VPC deployments, SSO, and strict audit logging.',
    icon: ShieldCheck,
  },
  {
    name: 'Supported Frameworks',
    description: 'Out-of-the-box support for Next.js, React, Vue, SvelteKit, Express, and more. AgentForge adapts its output to the best practices of your chosen framework.',
    icon: Terminal,
  },
]

export default function FeaturesPage() {
  return (
    <div className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[1000px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-h1 font-bold tracking-tight sm:text-hero text-text-primary">
            The Engine Behind AgentForge
          </h1>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            A comprehensive suite of intelligent tools designed to turn your ideas into production-ready software without the overhead of manual setup.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col relative group p-6 rounded-2xl bg-bg-glass backdrop-glass border border-border-default shadow-level-1 transition-all duration-500 hover:border-border-strong hover:shadow-brand-glow hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-subtle via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen rounded-2xl" />
                <dt className="flex items-center gap-x-3 text-body font-semibold leading-7 text-text-primary">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle group-hover:bg-brand-primary transition-colors">
                    <feature.icon className="h-5 w-5 text-brand-primary group-hover:text-text-primary transition-colors" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-body leading-7 text-text-secondary">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
