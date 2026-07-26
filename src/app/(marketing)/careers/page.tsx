import { Metadata } from 'next'
import { CheckCircle2, Globe, Heart, Laptop, Zap } from 'lucide-react'
import { Button } from '@/shared/ui/button'

export const metadata: Metadata = {
  title: 'Careers | AgentForge',
  description: 'Join the team building the future of AI-assisted software development.',
}

const benefits = [
  {
    name: 'Remote-First Culture',
    description: 'Work from anywhere in the world. We care about the impact you make, not where you sit.',
    icon: Globe,
  },
  {
    name: 'Top-Tier Health Coverage',
    description: '100% premium coverage for medical, dental, and vision for you and your dependents.',
    icon: Heart,
  },
  {
    name: 'Home Office Stipend',
    description: '$2,000 to set up your perfect workspace, plus a new laptop of your choice.',
    icon: Laptop,
  },
  {
    name: 'Unlimited PTO',
    description: 'Take the time you need to recharge. We mandate a minimum of 4 weeks off per year.',
    icon: Zap,
  },
]

const openRoles = [
  {
    id: 1,
    title: 'Senior Distributed Systems Engineer',
    department: 'Engineering',
    location: 'Remote (Americas/EMEA)',
    type: 'Full-time',
  },
  {
    id: 2,
    title: 'Machine Learning Researcher - Code Generation',
    department: 'AI',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    id: 3,
    title: 'Product Designer',
    department: 'Product',
    location: 'Remote (Americas)',
    type: 'Full-time',
  },
  {
    id: 4,
    title: 'Developer Advocate',
    department: 'Developer Relations',
    location: 'Remote',
    type: 'Full-time',
  },
]

export default function CareersPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Join AgentForge</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We are a small, highly technical team of engineers, designers, and researchers building the platform that will write the next generation of software.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="h-12 px-8">
              View Open Roles
            </Button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mx-auto mt-32 max-w-2xl sm:mt-40 lg:max-w-none">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Perks & Benefits</h2>
            <p className="mt-4 text-lg text-muted-foreground">Everything you need to do the best work of your life.</p>
          </div>
          <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.name} className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <benefit.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                </div>
                <dt className="text-lg font-semibold leading-7 text-foreground">{benefit.name}</dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">{benefit.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Hiring Process */}
        <div className="mx-auto mt-32 max-w-2xl lg:max-w-none bg-background/40 border border-border/40 rounded-3xl p-8 sm:p-16 backdrop-blur-md">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-8">Our Hiring Process</h2>
          <div className="grid sm:grid-cols-4 gap-8">
            <div className="relative">
               <div className="text-primary font-bold text-xl mb-2">01</div>
               <h3 className="font-semibold text-foreground mb-2">Intro Call</h3>
               <p className="text-sm text-muted-foreground">A 30-minute chat to align on background, interests, and culture fit.</p>
            </div>
            <div className="relative">
               <div className="text-primary font-bold text-xl mb-2">02</div>
               <h3 className="font-semibold text-foreground mb-2">Technical Deep Dive</h3>
               <p className="text-sm text-muted-foreground">A 60-minute discussion about systems you've built and architectural decisions.</p>
            </div>
            <div className="relative">
               <div className="text-primary font-bold text-xl mb-2">03</div>
               <h3 className="font-semibold text-foreground mb-2">Take-home / Pair Programming</h3>
               <p className="text-sm text-muted-foreground">A practical exercise assessing real-world problem solving (paid if take-home).</p>
            </div>
            <div className="relative">
               <div className="text-primary font-bold text-xl mb-2">04</div>
               <h3 className="font-semibold text-foreground mb-2">Founder Interview</h3>
               <p className="text-sm text-muted-foreground">Final conversation with our founders to discuss long-term vision and alignment.</p>
            </div>
          </div>
        </div>

        {/* Open Roles */}
        <div className="mx-auto mt-32 max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-10 text-center">Open Positions</h2>
          <div className="space-y-4">
            {openRoles.map((role) => (
              <div 
                key={role.id} 
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl border border-border/40 bg-background/40 hover:bg-background/60 hover:border-primary/30 transition-all cursor-pointer group"
              >
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{role.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                      {role.department}
                    </span>
                    <span className="flex items-center px-2 py-1">{role.location}</span>
                    <span className="flex items-center px-2 py-1 text-muted-foreground/50">•</span>
                    <span className="flex items-center px-2 py-1">{role.type}</span>
                  </div>
                </div>
                <Button variant="outline" className="shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <p className="text-muted-foreground">
               Don't see a role that fits? We are always looking for exceptional talent. <br/>
               Send your resume to <a href="mailto:careers@agentforge.dev" className="text-primary hover:underline">careers@agentforge.dev</a>
             </p>
          </div>
        </div>
      </div>
    </div>
  )
}
