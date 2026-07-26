import { Metadata } from 'next'
import { CheckCircle2, Activity, Cpu, Globe2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'System Status | AgentForge',
  description: 'Real-time operational status of AgentForge services.',
}

const services = [
  { name: 'API Services', status: 'Operational', uptime: '99.99%' },
  { name: 'Multi-Agent Engine', status: 'Operational', uptime: '99.98%' },
  { name: 'WebContainers', status: 'Operational', uptime: '99.99%' },
  { name: 'Authentication', status: 'Operational', uptime: '100.0%' },
  { name: 'Dashboard', status: 'Operational', uptime: '99.95%' },
]

export default function StatusPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
            System Status
          </h1>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
            <span className="text-lg font-medium">All Systems Operational</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
           <div className="bg-background/40 backdrop-blur-md border border-border/40 rounded-2xl p-6">
              <Activity className="h-6 w-6 text-primary mb-4" />
              <div className="text-2xl font-bold text-foreground">99.99%</div>
              <div className="text-sm text-muted-foreground">Overall Uptime</div>
           </div>
           <div className="bg-background/40 backdrop-blur-md border border-border/40 rounded-2xl p-6">
              <Cpu className="h-6 w-6 text-primary mb-4" />
              <div className="text-2xl font-bold text-foreground">42ms</div>
              <div className="text-sm text-muted-foreground">API Latency</div>
           </div>
           <div className="bg-background/40 backdrop-blur-md border border-border/40 rounded-2xl p-6">
              <Globe2 className="h-6 w-6 text-primary mb-4" />
              <div className="text-2xl font-bold text-foreground">0</div>
              <div className="text-sm text-muted-foreground">Active Incidents</div>
           </div>
        </div>

        <div className="bg-background/40 backdrop-blur-md border border-border/40 rounded-3xl overflow-hidden">
          <div className="px-6 py-4 border-b border-border/40 bg-muted/20">
             <h2 className="font-semibold text-foreground">Service Status</h2>
          </div>
          <ul className="divide-y divide-border/40">
            {services.map((service) => (
              <li key={service.name} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-foreground">{service.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">Uptime: {service.uptime} (90 days)</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-sm font-medium text-emerald-400">{service.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
