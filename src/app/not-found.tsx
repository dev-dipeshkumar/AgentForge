import Link from 'next/link'
import type { Metadata } from 'next'
import { ROUTES } from '@/config/constants'
import { Button } from '@/shared/ui/button'
import { Ghost } from 'lucide-react'
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: '404 — Page Not Found',
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 text-center relative overflow-hidden bg-bg-base">
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
          <div className="w-[800px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] mix-blend-screen" />
        </div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-subtle mb-8 border border-brand-primary/20 shadow-brand-glow">
            <Ghost className="h-12 w-12 text-brand-primary animate-bounce" />
          </div>
          <h1 className="text-h1 font-bold tracking-tight text-text-primary sm:text-hero mb-4">
            404 Not Found
          </h1>
          <p className="text-h3 text-text-secondary max-w-lg mb-10">
            The page you're looking for seems to have drifted into the void. Let's get you back to safety.
          </p>
          <Link href={ROUTES.HOME}>
            <Button size="lg" className="h-12 px-8">
              Return Home
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
