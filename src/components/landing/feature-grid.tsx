"use client"

import { motion } from "framer-motion"
import { Blocks, Code, Cpu, Globe2, ShieldCheck, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card"
import { easings } from "@/shared/animations"

const features = [
  {
    name: "Multi-Agent Architecture",
    description: "Specialized agents for planning, coding, and reviewing work together seamlessly to build your app.",
    icon: Cpu,
  },
  {
    name: "Instant WebContainers",
    description: "Your code runs instantly in browser-based Node.js environments. No setup or local dependencies required.",
    icon: Blocks,
  },
  {
    name: "Live Preview",
    description: "See your app update in real-time as the AI writes and modifies code right in front of you.",
    icon: Globe2,
  },
  {
    name: "Production-Ready Code",
    description: "The AI writes clean, modern React and Next.js code adhering to strict TypeScript standards.",
    icon: Code,
  },
  {
    name: "Automated QA & Security",
    description: "Reviewer agents continuously analyze code for bugs, security flaws, and performance bottlenecks.",
    icon: ShieldCheck,
  },
  {
    name: "One-Click Deploy",
    description: "When you're happy with the result, deploy directly to Vercel or your infrastructure of choice.",
    icon: Zap,
  },
]

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 bg-bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-small font-bold text-brand-primary">Everything you need</h2>
          <p className="mt-2 text-h1 font-bold text-text-primary sm:text-hero">
            A complete development ecosystem
          </p>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            AgentForge combines cutting-edge LLMs with secure browser environments to deliver a seamless end-to-end development experience.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: easings.smooth }}
              >
                <Card className="h-full relative bg-bg-glass backdrop-glass border-border-default transition-all duration-500 shadow-level-1 hover:shadow-brand-glow hover:border-brand-primary/50 hover:-translate-y-1 group overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-subtle via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen" />
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-subtle group-hover:bg-brand-primary transition-colors">
                      <feature.icon className="h-6 w-6 text-brand-primary group-hover:text-text-primary transition-colors" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-h3">{feature.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-body leading-7 text-text-secondary">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
