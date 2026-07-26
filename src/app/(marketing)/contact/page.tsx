import { Metadata } from 'next'
import { Mail, MessageSquare, MapPin, Clock } from 'lucide-react'
import { Button } from '@/shared/ui/button'

export const metadata: Metadata = {
  title: 'Contact Us | AgentForge',
  description: 'Get in touch with the AgentForge team for sales, support, or general inquiries.',
}

export default function ContactPage() {
  return (
    <div className="relative isolate py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-h1 font-bold text-text-primary sm:text-hero">Get in touch</h1>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            Whether you have a question about features, trials, pricing, need a demo, or anything else, our team is ready to answer all your questions.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-2">
          
          {/* Contact Information */}
          {/* Contact Information */}
          <div className="bg-bg-glass backdrop-glass border border-border-default shadow-level-1 rounded-3xl p-10">
            <h3 className="text-h2 font-bold text-text-primary mb-8">Contact Information</h3>
            
            <dl className="space-y-8">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-subtle">
                  <Mail className="h-5 w-5 text-brand-primary" />
                </div>
                <div>
                  <dt className="font-semibold text-text-primary">Sales & Support</dt>
                  <dd className="mt-1 text-text-secondary">
                    <a href="mailto:hello@agentforge.dev" className="hover:text-brand-primary transition-colors">hello@agentforge.dev</a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-subtle">
                  <MessageSquare className="h-5 w-5 text-brand-primary" />
                </div>
                <div>
                  <dt className="font-semibold text-text-primary">Community Discord</dt>
                  <dd className="mt-1 text-text-secondary">
                    <a href="#" className="hover:text-brand-primary transition-colors">Join our community server</a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-subtle">
                  <Clock className="h-5 w-5 text-brand-primary" />
                </div>
                <div>
                  <dt className="font-semibold text-text-primary">Response Time</dt>
                  <dd className="mt-1 text-text-secondary">
                    We aim to respond to all inquiries within 24 hours on business days. Enterprise customers receive priority 1-hour SLA routing.
                  </dd>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-subtle">
                  <MapPin className="h-5 w-5 text-brand-primary" />
                </div>
                <div>
                  <dt className="font-semibold text-text-primary">Headquarters (Remote-First)</dt>
                  <dd className="mt-1 text-text-secondary">
                    San Francisco, CA<br/>
                    United States
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Contact Form */}
          <div className="bg-bg-glass backdrop-glass border border-border-default shadow-level-1 rounded-3xl p-10">
            <h3 className="text-h2 font-bold text-text-primary mb-8">Send us a message</h3>
            <form action="#" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="block text-body font-semibold leading-6 text-text-primary">
                    First name
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="first-name"
                      id="first-name"
                      autoComplete="given-name"
                      className="block w-full rounded-md border border-border-default bg-bg-surface px-3.5 py-2 text-text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-body font-semibold leading-6 text-text-primary">
                    Last name
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="last-name"
                      id="last-name"
                      autoComplete="family-name"
                      className="block w-full rounded-md border border-border-default bg-bg-surface px-3.5 py-2 text-text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-body font-semibold leading-6 text-text-primary">
                    Email
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      className="block w-full rounded-md border border-border-default bg-bg-surface px-3.5 py-2 text-text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="inquiry-type" className="block text-body font-semibold leading-6 text-text-primary">
                    How can we help?
                  </label>
                  <div className="mt-2.5">
                    <select
                      id="inquiry-type"
                      name="inquiry-type"
                      className="block w-full rounded-md border border-border-default bg-bg-surface px-3.5 py-2 text-text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                    >
                      <option>General Inquiry</option>
                      <option>Sales & Enterprise</option>
                      <option>Technical Support</option>
                      <option>Demo Request</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-body font-semibold leading-6 text-text-primary">
                    Message
                  </label>
                  <div className="mt-2.5">
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="block w-full rounded-md border border-border-default bg-bg-surface px-3.5 py-2 text-text-primary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                      defaultValue={''}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button type="button" className="w-full">
                  Send message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
