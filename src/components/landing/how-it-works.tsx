"use client"

import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import { MessageSquare, LayoutTemplate, Rocket } from "lucide-react"

const steps = [
  {
    id: 1,
    name: "Describe your app",
    description: "Start by chatting with our AI. Describe the features, layout, and purpose of your application in plain English.",
    icon: MessageSquare,
  },
  {
    id: 2,
    name: "Agents plan and build",
    description: "The Architect agent creates a plan, the Coder writes the implementation, and the Reviewer ensures it is bug-free.",
    icon: LayoutTemplate,
  },
  {
    id: 3,
    name: "Preview and deploy",
    description: "Test the live application running in your browser, tweak it if necessary, and push to production with one click.",
    icon: Rocket,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[1000px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-small font-bold text-brand-primary">Simple process</h2>
          <p className="mt-2 text-h1 font-bold text-text-primary sm:text-hero">
            From idea to production in minutes
          </p>
        </div>

        <div className="relative">
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border-default/50 z-0">
            <div className="h-full bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: easings.smooth }}
                className="group text-center"
              >
                <div 
                  className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-background/50 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/5 relative transition-all duration-500 group-hover:shadow-primary/20 group-hover:-translate-y-1 animate-float" 
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <div className="absolute inset-0 rounded-full border border-brand-primary/20 bg-brand-primary/10 group-hover:bg-brand-primary/20 transition-colors duration-500" />
                  <step.icon className="h-10 w-10 text-brand-primary relative z-10 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-text-primary font-bold text-caption shadow-brand-glow">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-h3 font-bold mb-4 text-text-primary">{step.name}</h3>
                <p className="text-body text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
