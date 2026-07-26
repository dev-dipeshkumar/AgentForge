'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ROUTES } from '@/config/constants'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to error monitoring in production
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base px-6">
      <div className="text-center max-w-md">
        {/* Error icon */}
        <div className="w-12 h-12 rounded-xl bg-danger-bg border border-danger-text/30 flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger-text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className="text-h3 font-semibold text-text-primary mb-2">
          Something went wrong
        </h1>
        <p className="text-body text-text-secondary mb-8 leading-relaxed">
          {error.message ?? 'An unexpected error occurred. Please try again.'}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-hover text-text-primary text-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            Try again
          </button>
          <Link
            href={ROUTES.HOME}
            className="px-4 py-2 rounded-lg border border-border-default hover:border-border-strong bg-bg-surface hover:bg-bg-elevated text-text-primary text-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  )
}
