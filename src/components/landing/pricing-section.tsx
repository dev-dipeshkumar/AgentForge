"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card"
import { cn } from "@/shared/utils/cn"
import { easings } from "@/shared/animations"

const tiers = [
  {
    name: "Starter",
    id: "tier-starter",
    href: "#",
    priceMonthly: "$0",
    description: "Perfect for exploring the AgentForge capabilities.",
    features: [
      "5 AI generations per month",
      "Public workspaces only",
      "Community support",
      "Basic export options",
    ],
    featured: false,
  },
  {
    name: "Pro",
    id: "tier-pro",
    href: "#",
    priceMonthly: "$29",
    description: "For professional developers building production apps.",
    features: [
      "Unlimited AI generations",
      "Private workspaces",
      "Priority email support",
      "Custom domains",
      "Advanced export & Vercel deploy",
      "Custom knowledge base",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    href: "#",
    priceMonthly: "$99",
    description: "Dedicated support and infrastructure for teams.",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "SSO & advanced security",
      "Custom AI model fine-tuning",
      "SLA guarantee",
    ],
    featured: false,
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = React.useState(false)

  return (
    <section id="pricing" className="relative py-24 bg-bg-surface overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[800px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-small font-bold text-brand-primary">Pricing</h2>
          <p className="mt-2 text-h1 font-bold text-text-primary sm:text-hero">
            Choose the right plan for you
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-h3 leading-8 text-text-secondary">
          Whether you're a hobbyist or an enterprise team, we have a plan that fits your needs.
        </p>
        
        <div className="mt-16 mb-12 flex justify-center">
          <div className="flex items-center gap-x-2 rounded-full p-1 border border-border-default bg-bg-base">
            <button
              type="button"
              className={cn(
                "rounded-full px-4 py-2 text-body font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
                !isAnnual ? "bg-brand-primary text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
              )}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={cn(
                "rounded-full px-4 py-2 text-body font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
                isAnnual ? "bg-brand-primary text-text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
              )}
              onClick={() => setIsAnnual(true)}
            >
              Annually <span className="hidden sm:inline text-caption font-normal opacity-80">(Save 20%)</span>
            </button>
          </div>
        </div>

        <div className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: easings.smooth }}
                className={cn(
                  "flex flex-col justify-between",
                  tier.featured ? "lg:z-10 lg:-mt-4 lg:mb-4" : ""
                )}
              >
                  <Card className={cn(
                    "flex-1 h-full flex flex-col relative overflow-hidden transition-all duration-500",
                    tier.featured 
                      ? "bg-bg-glass backdrop-glass border-transparent shadow-brand-glow group hover:-translate-y-1" 
                      : "bg-bg-glass backdrop-glass border-border-default shadow-level-1 hover:border-border-strong hover:-translate-y-1"
                  )}>
                    {tier.featured && (
                      <>
                        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-primary/30 via-brand-subtle to-brand-hover/20 opacity-30 animate-pulse" />
                        {/* Premium border spin effect */}
                        <div className="absolute inset-[-2px] -z-10 rounded-[inherit] bg-[conic-gradient(from_0deg,transparent_0_340deg,var(--brand-primary)_360deg)] animate-border-spin opacity-50 mix-blend-screen" />
                        <div className="absolute inset-[1px] -z-10 rounded-[inherit] bg-bg-elevated/90 backdrop-glass" />
                      </>
                    )}
                  {tier.featured && (
                    <div className="absolute -top-4 left-0 right-0 mx-auto w-32 rounded-full bg-brand-primary px-3 py-1 text-center text-caption font-semibold text-text-primary shadow-sm">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className={cn(tier.featured ? "pt-8" : "")}>
                    <CardTitle className="text-h2 text-text-primary">{tier.name}</CardTitle>
                    <CardDescription className="pt-2 text-body text-text-secondary">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mt-2 flex items-baseline gap-x-1 text-text-primary">
                      <span className="text-hero font-bold tracking-tight">
                        {isAnnual && tier.name !== "Starter" 
                          ? `$${Math.round(parseInt(tier.priceMonthly.replace('$', '')) * 0.8)}` 
                          : tier.priceMonthly}
                      </span>
                      <span className="text-body font-semibold leading-6 text-text-secondary">/month</span>
                    </div>
                    <ul role="list" className="mt-8 space-y-3 text-body leading-6 text-text-secondary">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex gap-x-3">
                          <Check className="h-6 w-5 flex-none text-brand-primary" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className={cn(
                        "w-full transition-all duration-300",
                        tier.featured ? "shadow-brand-glow hover:scale-105" : "hover:bg-brand-subtle hover:text-brand-primary"
                      )}
                      variant={tier.featured ? "default" : "outline"}
                      size="lg"
                    >
                      Get started
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
