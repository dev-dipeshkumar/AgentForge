"use client"

import * as React from "react"
import Link from "next/link"
import { Zap } from "lucide-react"
import { motion } from "framer-motion"
import { easings } from "@/shared/animations"

const testimonials = [
  {
    quote: "AgentForge cut our prototype-to-production time from weeks to hours. I described the feature in plain English and our agents handled the rest.",
    author: "Sarah Chen",
    role: "CTO at Aethon Labs",
  },
  {
    quote: "The multi-agent architecture is genuinely impressive. It feels like having a senior engineer who never sleeps reviewing and improving your code.",
    author: "Marcus Webb",
    role: "Lead Engineer at Pulse",
  },
  {
    quote: "We shipped our entire MVP in a single weekend. The AI planning engine mapped out a system design I would have spent days architecting.",
    author: "Priya Nair",
    role: "Founder at Lumina",
  },
]

const features = [
  "Multi-agent orchestration",
  "In-browser WebContainers",
  "One-click deployment",
  "GitHub integration",
]

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [testimonialIndex, setTestimonialIndex] = React.useState(0)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setTestimonialIndex(Math.floor(Math.random() * testimonials.length))
    setMounted(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Always render the same testimonial on the initial paint so SSR and the
  // first client render match. After hydration we may swap to a random one.
  const testimonial = mounted
    ? (testimonials[testimonialIndex] ?? testimonials[0]!)
    : testimonials[0]!

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* ── Left Brand Panel ─────────────────────────────── */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-zinc-950 overflow-hidden">
        {/* Ambient mesh glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-hover/15 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-subtle/10 rounded-full blur-[80px]" />
        </div>

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary text-text-primary shadow-brand-glow transition-transform group-hover:scale-105">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-h3 font-bold tracking-tight text-white">AgentForge</span>
          </Link>
        </div>

        {/* Center hero text */}
        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: easings.smooth }}
          >
            <h2 className="text-h1 font-bold leading-tight text-white">
              Build software at the{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                speed of thought.
              </span>
            </h2>
            <p className="mt-4 text-h3 text-zinc-400 leading-relaxed">
              A team of AI agents plans, writes, reviews, and deploys your code — all in one place.
            </p>
          </motion.div>

          {/* Feature list */}
          <motion.ul
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: easings.smooth }}
          >
            {features.map((f, i) => (
              <li key={f} className="flex items-center gap-3 text-zinc-300 text-body">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 ring-1 ring-brand-primary/40">
                  <svg className="h-3 w-3 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Testimonial */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: easings.smooth }}
        >
          <blockquote className="rounded-xl border border-white/10 bg-white/5 backdrop-glass p-6 shadow-level-1">
            <p className="text-body leading-relaxed text-zinc-300 italic">
              "{testimonial.quote}"
            </p>
            <footer className="mt-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-white text-caption font-bold">
                {testimonial.author.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <div className="text-body font-semibold text-white">{testimonial.author}</div>
                <div className="text-small text-zinc-500">{testimonial.role}</div>
              </div>
            </footer>
          </blockquote>
        </motion.div>
      </div>

      {/* ── Right Form Panel ──────────────────────────────── */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10 bg-bg-base min-h-screen lg:min-h-0">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8 flex items-center gap-2.5">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary text-text-primary shadow-brand-glow transition-transform group-hover:scale-105">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-h3 font-bold tracking-tight text-text-primary">AgentForge</span>
          </Link>
        </div>

        <motion.div
          className="w-full max-w-[400px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easings.smooth }}
        >
          {children}
        </motion.div>

        {/* Back link */}
        <p className="mt-8 text-small text-text-secondary">
          <Link href="/" className="hover:text-text-primary transition-colors underline underline-offset-4">
            ← Back to AgentForge
          </Link>
        </p>
      </div>
    </div>
  )
}
