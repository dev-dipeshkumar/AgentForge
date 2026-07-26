import { Metadata } from 'next'
import { Check } from "lucide-react"
import { Button } from "@/shared/ui/button"
import { cn } from "@/shared/utils/cn"

export const metadata: Metadata = {
  title: 'Pricing | AgentForge',
  description: 'Simple, transparent pricing for AI-powered software development. Choose the plan that fits your team.',
}

const tiers = [
  {
    name: 'Starter',
    id: 'tier-starter',
    href: '#',
    priceMonthly: '$0',
    description: 'Perfect for exploring AgentForge and building hobby projects.',
    features: ['5 AI generations per day', 'Basic WebContainers access', 'Public projects only', 'Community support'],
    featured: false,
  },
  {
    name: 'Pro',
    id: 'tier-pro',
    href: '#',
    priceMonthly: '$29',
    description: 'For professional developers building production applications.',
    features: [
      'Unlimited AI generations',
      'Advanced multi-agent planning',
      'Private projects & GitHub sync',
      'Priority email support',
      'Custom domains',
    ],
    featured: true,
  },
  {
    name: 'Team',
    id: 'tier-team',
    href: '#',
    priceMonthly: '$99',
    description: 'For startups and teams collaborating on shared codebases.',
    features: [
      'Everything in Pro',
      'Up to 5 team members',
      'Shared project workspaces',
      'Real-time collaboration',
      'Role-based access control',
      'Dedicated success manager',
    ],
    featured: false,
  },
]

const faqs = [
  {
    id: 1,
    question: "How do AI generation limits work?",
    answer:
      "Starter plans are limited to 5 high-level prompt generations per day. Pro and Team plans include unlimited generations, subject to standard fair use policies.",
  },
  {
    id: 2,
    question: "What is your refund policy?",
    answer:
      "We offer a 14-day money-back guarantee for all new paid subscriptions. If you're not satisfied, simply cancel and contact our support team for a full refund.",
  },
  {
    id: 3,
    question: "Can I bring my own API keys?",
    answer:
      "Yes. Enterprise customers have the option to connect their own OpenAI or Anthropic API keys to utilize their negotiated rates and custom models.",
  },
  {
    id: 4,
    question: "How do I upgrade or downgrade?",
    answer:
      "You can change your plan at any time from your billing settings. Upgrades take effect immediately, while downgrades take effect at the start of your next billing cycle.",
  },
]

export default function PricingPage() {
  return (
    <div className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[800px] h-[500px] bg-primary/5 rounded-full blur-[100px] mix-blend-screen" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-body font-semibold leading-7 text-brand-primary">Pricing</h2>
          <p className="mt-2 text-h1 font-bold tracking-tight text-text-primary sm:text-hero">
            Pricing plans for teams of all sizes
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-h3 leading-8 text-text-secondary">
          Choose an affordable plan that's packed with the best features for engaging your audience, creating customer loyalty, and driving sales.
        </p>

        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
          {tiers.map((tier) => {
            const isFeatured = tier.featured;
            return (
            <div
              key={tier.id}
              className={cn(
                "relative transition-all duration-500 rounded-3xl",
                isFeatured 
                  ? "scale-105 z-10 shadow-level-2 p-[1px] overflow-hidden" 
                  : "bg-bg-glass backdrop-glass ring-1 ring-border-default hover:ring-border-strong p-8"
              )}
            >
              {isFeatured && (
                <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,var(--brand-primary)_50%,transparent_100%)] opacity-80" />
              )}
              <div className={cn(
                "relative h-full w-full rounded-[calc(1.5rem-1px)] flex flex-col",
                isFeatured ? "bg-bg-base/95 backdrop-glass p-8" : ""
              )}>
                <h3 className="text-h3 font-semibold leading-8 text-text-primary">{tier.name}</h3>
                <p className="mt-4 text-body leading-6 text-text-secondary">{tier.description}</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-h1 font-bold tracking-tight text-text-primary">{tier.priceMonthly}</span>
                  <span className="text-body font-semibold leading-6 text-text-secondary">/month</span>
                </p>
              <Button 
                className="mt-6 w-full" 
                variant={tier.featured ? "default" : "outline"}
                size="lg"
              >
                Get started
              </Button>
              <ul role="list" className="mt-8 space-y-3 text-body leading-6 text-text-secondary">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-brand-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              </div>
            </div>
          )})}
        </div>

        <div className="mx-auto mt-24 max-w-4xl divide-y divide-border-default">
          <h2 className="text-h2 font-bold leading-10 tracking-tight text-text-primary">Frequently asked questions</h2>
          <dl className="mt-10 space-y-6 divide-y divide-border-default">
            {faqs.map((faq) => (
              <div key={faq.id} className="pt-6">
                <dt>
                  <span className="text-body font-semibold leading-7 text-text-primary">{faq.question}</span>
                </dt>
                <dd className="mt-2 pr-12">
                  <p className="text-body leading-7 text-text-secondary">{faq.answer}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
