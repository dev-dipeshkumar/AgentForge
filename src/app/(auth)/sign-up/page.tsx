"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { easings } from "@/shared/animations"

import { cn } from "@/shared/utils/cn"
import { ROUTES } from "@/config/constants"
import { OAuthButton } from "@/features/auth/components/oauth-button"
import { PasswordInput } from "@/features/auth/components/password-input"
import { PasswordStrengthMeter } from "@/features/auth/components/password-strength-meter"

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.06, ease: easings.smooth },
  }),
}

export default function SignUpPage() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [agreed, setAgreed] = React.useState(false)
  const [loading, setLoading] = React.useState<null | "github" | "google" | "email">(null)
  const [error, setError] = React.useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({})

  const handleOAuth = async (provider: "github" | "google") => {
    setError(null)
    setLoading(provider)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(null)
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = "Full name is required."
    if (!email.trim()) errs.email = "Email address is required."
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Please enter a valid email."
    if (!password) errs.password = "Password is required."
    else if (password.length < 8) errs.password = "Password must be at least 8 characters."
    if (!agreed) errs.agreed = "You must accept the terms to continue."
    return errs
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      return
    }
    setFieldErrors({})
    setLoading("email")
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(null)
    // On success → redirect to /onboarding
    window.location.href = "/onboarding"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible" className="space-y-1.5">
        <h1 className="text-h2 font-bold tracking-tight text-text-primary">Create your account</h1>
        <p className="text-body text-text-secondary">
          Start building with AI agents. Free forever, no credit card required.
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

      {/* Form */}
      <motion.form
        custom={3}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleSignUp}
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

        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-body font-medium text-text-primary">Full name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => { setName(e.target.value); setFieldErrors(p => ({ ...p, name: "" })) }}
            className={cn(
              "flex h-11 w-full rounded-lg border bg-bg-surface px-3 py-2 text-body text-text-primary",
              "placeholder:text-text-tertiary transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:border-brand-primary",
              fieldErrors.name ? "border-danger-text ring-1 ring-danger-text" : "border-border-default"
            )}
          />
          {fieldErrors.name && <p className="text-caption text-danger-text">{fieldErrors.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-body font-medium text-text-primary">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setFieldErrors(p => ({ ...p, email: "" })) }}
            className={cn(
              "flex h-11 w-full rounded-lg border bg-bg-surface px-3 py-2 text-body text-text-primary",
              "placeholder:text-text-tertiary transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:border-brand-primary",
              fieldErrors.email ? "border-danger-text ring-1 ring-danger-text" : "border-border-default"
            )}
          />
          {fieldErrors.email && <p className="text-caption text-danger-text">{fieldErrors.email}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label htmlFor="password" className="text-body font-medium text-text-primary">Password</label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setFieldErrors(p => ({ ...p, password: "" })) }}
            className={fieldErrors.password ? "border-danger-text ring-1 ring-danger-text" : ""}
          />
          {password && <PasswordStrengthMeter password={password} className="mt-2" />}
          {fieldErrors.password && <p className="text-caption text-danger-text">{fieldErrors.password}</p>}
        </div>

        {/* Terms */}
        <div className="space-y-1">
          <div className="flex items-start gap-2.5">
            <input
              id="terms"
              type="checkbox"
              checked={agreed}
              onChange={(e) => { setAgreed(e.target.checked); setFieldErrors(p => ({ ...p, agreed: "" })) }}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-default accent-brand-primary cursor-pointer"
            />
            <label htmlFor="terms" className="text-body text-text-secondary cursor-pointer leading-snug">
              I agree to AgentForge&apos;s{" "}
              <Link href="/terms" className="text-brand-primary hover:underline" target="_blank">Terms of Service</Link>
              {" "}and{" "}
              <Link href="/privacy" className="text-brand-primary hover:underline" target="_blank">Privacy Policy</Link>
            </label>
          </div>
          {fieldErrors.agreed && <p className="text-caption text-danger-text pl-6">{fieldErrors.agreed}</p>}
        </div>

        {/* Submit */}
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
            "Create account"
          )}
        </button>
      </motion.form>

      {/* Sign in link */}
      <motion.p
        custom={4}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="text-center text-body text-text-secondary"
      >
        Already have an account?{" "}
        <Link href={ROUTES.SIGN_IN} className="font-medium text-brand-primary hover:text-brand-hover transition-colors">
          Sign in
        </Link>
      </motion.p>
    </div>
  )
}
