"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ChevronRight, Zap, Users, Cpu, Layers3, Box, Globe, Terminal, Code2 } from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { easings } from "@/shared/animations"

// ── Types ──────────────────────────────────────────────────────────────────

type Step = 0 | 1 | 2 | 3

interface OnboardingState {
  name: string
  buildFocus: string
  frameworks: string[]
  aiModel: string
  teamSize: "solo" | "team" | ""
  inviteEmails: string
}

// ── Data ───────────────────────────────────────────────────────────────────

const BUILD_FOCUS = [
  { id: "saas", label: "SaaS Application", icon: Globe },
  { id: "api", label: "API / Backend", icon: Terminal },
  { id: "dashboard", label: "Dashboard / Admin", icon: Layers3 },
  { id: "landing", label: "Landing Page", icon: Code2 },
  { id: "mobile", label: "Mobile App", icon: Box },
  { id: "other", label: "Something else", icon: Zap },
]

const FRAMEWORKS = [
  { id: "nextjs", label: "Next.js" },
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "svelte", label: "SvelteKit" },
  { id: "express", label: "Express" },
  { id: "fastapi", label: "FastAPI" },
]

const AI_MODELS = [
  { id: "gpt4o", label: "GPT-4o", tag: "Best Quality" },
  { id: "gpt4o-mini", label: "GPT-4o mini", tag: "Fastest" },
  { id: "claude", label: "Claude 3.5 Sonnet", tag: "Recommended" },
]

// ── Animation Variants ─────────────────────────────────────────────────────

const pageVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: easings.smooth },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -40 : 40,
    opacity: 0,
    transition: { duration: 0.2, ease: easings.smooth },
  }),
}

// ── Step Components ────────────────────────────────────────────────────────

function Step0Welcome({ state, setState }: { state: OnboardingState; setState: (s: OnboardingState) => void }) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-h2 font-bold text-text-primary">Welcome to AgentForge 👋</h2>
        <p className="text-body text-text-secondary">Let's personalize your experience. What will you build first?</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {BUILD_FOCUS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setState({ ...state, buildFocus: id })}
            className={cn(
              "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
              state.buildFocus === id
                ? "border-brand-primary bg-brand-subtle shadow-brand-glow"
                : "border-border-default hover:border-border-strong hover:bg-bg-elevated"
            )}
          >
            <div className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
              state.buildFocus === id ? "bg-brand-primary text-text-primary" : "bg-bg-surface text-text-secondary"
            )}>
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-body font-medium text-text-primary">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Step1TechStack({ state, setState }: { state: OnboardingState; setState: (s: OnboardingState) => void }) {
  const toggle = (id: string) => {
    const has = state.frameworks.includes(id)
    setState({
      ...state,
      frameworks: has ? state.frameworks.filter(f => f !== id) : [...state.frameworks, id],
    })
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-h2 font-bold text-text-primary">Your tech stack</h2>
        <p className="text-body text-text-secondary">Select the frameworks you work with most. Choose all that apply.</p>
      </div>

      <div className="space-y-4">
        <p className="text-body font-medium text-text-primary">Frameworks</p>
        <div className="grid grid-cols-3 gap-2">
          {FRAMEWORKS.map(({ id, label }) => {
            const selected = state.frameworks.includes(id)
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggle(id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-body font-medium transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                  selected
                    ? "border-brand-primary bg-brand-subtle text-brand-primary"
                    : "border-border-default hover:border-border-strong hover:bg-bg-elevated text-text-primary"
                )}
              >
                {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-body font-medium text-text-primary">Preferred AI model</p>
        <div className="space-y-2">
          {AI_MODELS.map(({ id, label, tag }) => (
            <button
              key={id}
              type="button"
              onClick={() => setState({ ...state, aiModel: id })}
              className={cn(
                "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-body transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                state.aiModel === id
                  ? "border-brand-primary bg-brand-subtle"
                  : "border-border-default hover:border-border-strong hover:bg-bg-elevated"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors",
                  state.aiModel === id ? "border-brand-primary bg-brand-primary" : "border-border-default"
                )}>
                  {state.aiModel === id && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                </div>
                <span className="font-medium text-text-primary">{label}</span>
              </div>
              <span className={cn(
                "rounded-full px-2 py-0.5 text-caption font-medium",
                state.aiModel === id ? "bg-brand-primary/20 text-brand-primary" : "bg-bg-surface text-text-secondary"
              )}>
                {tag}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Step2Team({ state, setState }: { state: OnboardingState; setState: (s: OnboardingState) => void }) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-h2 font-bold text-text-primary">How are you building?</h2>
        <p className="text-body text-text-secondary">This helps us optimize the workspace experience for you.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { id: "solo", label: "Solo Developer", desc: "Just me, building independently", icon: Cpu },
          { id: "team", label: "With a Team", desc: "Collaborating with others", icon: Users },
        ].map(({ id, label, desc, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setState({ ...state, teamSize: id as "solo" | "team" })}
            className={cn(
              "flex flex-col items-start gap-3 rounded-xl border p-5 text-left transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
              state.teamSize === id
                ? "border-brand-primary bg-brand-subtle shadow-brand-glow"
                : "border-border-default hover:border-border-strong hover:bg-bg-elevated"
            )}
          >
            <div className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-colors",
              state.teamSize === id ? "bg-brand-primary text-text-primary" : "bg-bg-surface text-text-secondary"
            )}>
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <div className="text-body font-semibold text-text-primary">{label}</div>
              <div className="text-caption text-text-secondary mt-0.5">{desc}</div>
            </div>
          </button>
        ))}
      </div>

      {state.teamSize === "team" && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <label htmlFor="invites" className="text-body font-medium text-text-primary">
            Invite teammates{" "}
            <span className="text-text-secondary font-normal">(optional)</span>
          </label>
          <textarea
            id="invites"
            rows={3}
            placeholder="colleague@example.com, another@example.com"
            value={state.inviteEmails}
            onChange={(e) => setState({ ...state, inviteEmails: e.target.value })}
            className={cn(
              "flex w-full resize-none rounded-lg border border-border-default bg-bg-surface px-3 py-2.5 text-body text-text-primary",
              "placeholder:text-text-tertiary transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:border-brand-primary"
            )}
          />
          <p className="text-caption text-text-secondary">Separate multiple emails with commas. You can also invite later from settings.</p>
        </motion.div>
      )}
    </div>
  )
}

function Step3Complete() {
  return (
    <div className="space-y-8 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success-bg ring-2 ring-success-text/30"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.4, delay: 0.4 }}
        >
          <Check className="h-10 w-10 text-success-text" />
        </motion.div>
      </motion.div>

      <div className="space-y-2">
        <h2 className="text-h2 font-bold text-text-primary">You're all set! 🚀</h2>
        <p className="text-body text-text-secondary leading-relaxed">
          Your AgentForge workspace is ready. Describe your project and let the agents handle the rest.
        </p>
      </div>

      <div className="rounded-xl border border-border-default bg-bg-surface p-5 text-left space-y-3">
        <p className="text-body font-semibold text-text-primary">What happens next:</p>
        {[
          "Your workspace is provisioned instantly",
          "AI agents are ready to receive your first prompt",
          "Preview, edit, and deploy without any local setup",
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
            className="flex items-start gap-2.5 text-body text-text-secondary"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-brand-primary text-caption font-bold">
              {i + 1}
            </span>
            {item}
          </motion.div>
        ))}
      </div>

      <Link
        href="/dashboard"
        className={cn(
          "flex h-12 w-full items-center justify-center gap-2 rounded-xl text-body font-semibold",
          "bg-brand-primary text-text-primary shadow-brand-glow",
          "transition-all duration-200 hover:bg-brand-hover hover:-translate-y-0.5"
        )}
      >
        Create your first workspace
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  )
}

// ── Main Onboarding Component ───────────────────────────────────────────────

const STEPS = ["Welcome", "Tech Stack", "Team", "Ready"]
const TOTAL = STEPS.length

export default function OnboardingPage() {
  const [step, setStep] = React.useState<Step>(0)
  const [direction, setDirection] = React.useState(1)
  const [state, setState] = React.useState<OnboardingState>({
    name: "",
    buildFocus: "",
    frameworks: [],
    aiModel: "claude",
    teamSize: "",
    inviteEmails: "",
  })

  const canContinue = React.useMemo(() => {
    if (step === 0) return !!state.buildFocus
    if (step === 1) return state.frameworks.length > 0 && !!state.aiModel
    if (step === 2) return !!state.teamSize
    return true
  }, [step, state])

  const next = () => {
    if (step < TOTAL - 1) {
      setDirection(1)
      setStep((s) => (s + 1) as Step)
    }
  }

  const back = () => {
    if (step > 0) {
      setDirection(-1)
      setStep((s) => (s - 1) as Step)
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-caption text-text-secondary">
          <span className="font-medium">Step {step + 1} of {TOTAL}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="flex gap-1.5">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all duration-500",
                i <= step ? "bg-brand-primary" : "bg-border-default"
              )}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="overflow-hidden min-h-[360px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {step === 0 && <Step0Welcome state={state} setState={setState} />}
            {step === 1 && <Step1TechStack state={state} setState={setState} />}
            {step === 2 && <Step2Team state={state} setState={setState} />}
            {step === 3 && <Step3Complete />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      {step < 3 && (
        <div className="flex items-center justify-between gap-4 pt-2">
          {step > 0 ? (
            <button
              type="button"
              onClick={back}
              className="flex h-11 items-center gap-1.5 rounded-lg border border-border-default px-4 text-body font-medium text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              Back
            </button>
          ) : (
            <div />
          )}
          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className={cn(
              "flex h-11 items-center gap-2 rounded-lg px-6 text-body font-semibold transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
              canContinue
                ? "bg-brand-primary text-text-primary shadow-brand-glow hover:bg-brand-hover hover:-translate-y-0.5"
                : "bg-bg-surface text-text-secondary cursor-not-allowed border border-border-default"
            )}
          >
            {step === 2 ? "Finish setup" : "Continue"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
