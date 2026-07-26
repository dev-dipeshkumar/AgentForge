"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/shared/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { easings } from "@/shared/animations"

const testimonials = [
  {
    body: "AgentForge completely changed how our team prototypes. We can go from an idea to a working Next.js app in minutes.",
    author: {
      name: "Sarah Jenkins",
      handle: "@sjenkins",
      imageUrl: "https://i.pravatar.cc/150?u=sarah",
      role: "Lead Product Designer",
    },
  },
  {
    body: "The AI Reviewer caught a subtle memory leak before we even deployed. The multi-agent approach is the future of coding.",
    author: {
      name: "David Chen",
      handle: "@davidc",
      imageUrl: "https://i.pravatar.cc/150?u=david",
      role: "Senior Full Stack Engineer",
    },
  },
  {
    body: "Having the WebContainer right in the browser means I don't spend hours setting up local environments. It just works.",
    author: {
      name: "Elena Rodriguez",
      handle: "@erodriguez",
      imageUrl: "https://i.pravatar.cc/150?u=elena",
      role: "Startup Founder",
    },
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[1200px] h-[400px] bg-brand-primary/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-small font-bold text-brand-primary">Testimonials</h2>
          <p className="mt-2 text-h1 font-bold text-text-primary sm:text-hero">
            Loved by developers worldwide
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author.handle}
                initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card className="h-full relative bg-bg-glass backdrop-glass border-border-default shadow-level-1 hover:shadow-brand-glow hover:-translate-y-1 hover:border-brand-primary/50 transition-all duration-500 group overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-subtle via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen" />
                  <CardHeader className="relative z-10">
                    <Quote className="h-8 w-8 text-brand-primary/40 mb-4 transition-colors group-hover:text-brand-primary/60" />
                    <p className="text-body leading-7 text-text-primary font-medium">
                      "{testimonial.body}"
                    </p>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="mt-6 flex items-center gap-x-4">
                      <Avatar className="h-12 w-12 border border-border-default grayscale group-hover:grayscale-0 transition-all duration-500 shadow-sm group-hover:shadow-brand-glow">
                        <AvatarImage src={testimonial.author.imageUrl} alt={testimonial.author.name} />
                        <AvatarFallback>{testimonial.author.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-text-primary">{testimonial.author.name}</div>
                        <div className="text-caption text-text-secondary">{testimonial.author.role}</div>
                      </div>
                    </div>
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
