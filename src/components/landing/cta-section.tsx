"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles } from "lucide-react"

import { Button } from "@/shared/ui/button"
import { easings } from "@/shared/animations"

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 border-t border-border-default">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-bg-base/90 z-10 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black_100%)]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/20 rounded-full blur-[100px] mix-blend-screen animate-mesh" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: easings.smooth }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-subtle shadow-brand-glow ring-1 ring-brand-primary/20">
            <Sparkles className="h-8 w-8 text-brand-primary" />
          </div>
          <h2 className="text-h1 font-bold sm:text-hero text-text-primary">
            Ready to forge your next application?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-h3 leading-8 text-text-secondary">
            Join thousands of developers using AgentForge to build software faster and smarter. Start your free tier today.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/sign-up">
              <Button size="lg" className="h-12 px-8 text-body shadow-brand-glow transition-all hover:scale-105">
                Get started for free
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="h-12 px-8 text-body font-semibold leading-6 bg-bg-glass backdrop-glass transition-all hover:bg-bg-elevated hover:scale-105 shadow-level-1">
                Contact sales <span aria-hidden="true" className="ml-2">→</span>
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
