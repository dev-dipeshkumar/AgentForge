"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { easings } from "@/shared/animations"
import type { Metadata } from "next"

import { cn } from "@/shared/utils/cn"
import { ROUTES } from "@/config/constants"
import { OAuthButton } from "@/features/auth/components/oauth-button"
import { PasswordInput } from "@/features/auth/components/password-input"

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.06, ease: easings.smooth },
  }),
}

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [remember, setRemember] = React.useState(false)
  const [loading, setLoading] = React.useState<null | "github" | "google" | "email">(null)
  const [error, setError] = React.useState<string | null>(null)

  const handleOAuth = async (provider: "github" | "google") => {
    setError(null)
    setLoading(provider)
    // Simulate OAuth redirect delay — wire to real auth here
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(null)
  }

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email || !password) {
      setError("Please fill in all fields.")
      return
    }

    setLoading("email")
    await new Promise((r) => setTimeout(r, 1000))

    // Simulate incorrect credentials for demo
    setLoading(null)
    setError("Invalid email or password. Please try again.")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible" className="space-y-1.5">
        <h1 className="text-h2 font-bold tracking-tight text-text-primary">Welcome back</h1>
        <p className="text-body text-text-secondary">
          Sign in to your AgentForge workspace.
        </p>
      </motion.div>

      {/* OAuth Buttons */}
      <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible" className="space-y-3">
        <OAuthButton
          provider="github"
          loading={loading === "github"}
          onClick={() => handleOAuth("github")}
        >
          Continue with GitHub
        </OAuthButton>
        <OAuthButton
          provider="google"
          loading={loading === "google"}
          onClick={() => handleOAuth("google")}
        >
          Continue with Google
        </OAuthButton>
      </motion.div>

      {/* Divider */}
      <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible" className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-border-default" />
        </div>
        <div className="relative flex justify-center text-caption uppercase">
          <span className="bg-bg-base px-3 text-text-tertiary tracking-widest">or</span>
        </div>
      </motion.div>

      {/* Email Form */}
      <motion.form
        custom={3}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleEmailSignIn}
        className="space-y-4"
        noValidate
      >
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg border border-danger-text/30 bg-danger-bg px-4 py-3 text-body text-danger-text"
            role="alert"
          >
            {error}
          </motion.div>
        )}

        <div className="space-y-2">
          <label htmlFor="email" className="text-body font-medium text-text-primary">
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "flex h-11 w-full rounded-lg border border-border-default bg-bg-surface px-3 py-2 text-body text-text-primary",
              "placeholder:text-text-tertiary transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:border-brand-primary"
            )}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-body font-medium text-text-primary">
              Password
            </label>
            <Link
              href="#"
              className="text-small text-text-secondary hover:text-brand-primary transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-border-default accent-brand-primary cursor-pointer"
          />
          <label htmlFor="remember" className="text-body text-text-secondary cursor-pointer select-none">
            Remember me for 30 days
          </label>
        </div>

        <button
          type="submit"
          disabled={loading === "email"}
          className={cn(
            "relative flex h-11 w-full items-center justify-center rounded-lg px-4 text-body font-semibold",
            "bg-brand-primary text-text-primary shadow-brand-glow",
            "transition-all duration-200 hover:bg-brand-hover hover:shadow-brand-glow hover:-translate-y-0.5",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
            "disabled:opacity-60 disabled:pointer-events-none"
          )}
          aria-busy={loading === "email"}
        >
          {loading === "email" ? (
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            "Sign in"
          )}
        </button>
      </motion.form>

      {/* Sign up link */}
      <motion.p
        custom={4}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="text-center text-body text-text-secondary"
      >
        Don&apos;t have an account?{" "}
        <Link href={ROUTES.SIGN_UP} className="font-medium text-brand-primary hover:text-brand-hover transition-colors">
          Start for free
        </Link>
      </motion.p>
    </div>
  )
}
