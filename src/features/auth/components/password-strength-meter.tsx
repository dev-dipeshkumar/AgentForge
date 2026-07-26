"use client"

import { useMemo } from "react"
import { cn } from "@/shared/utils/cn"

type StrengthLevel = 0 | 1 | 2 | 3 | 4

function getStrength(password: string): StrengthLevel {
  if (!password) return 0
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return Math.min(4, score) as StrengthLevel
}

const LEVELS = [
  { label: "", color: "bg-border-default" },
  { label: "Weak", color: "bg-danger-text" },
  { label: "Fair", color: "bg-warning-text" },
  { label: "Good", color: "bg-info-text" },
  { label: "Strong", color: "bg-success-text" },
]

interface PasswordStrengthMeterProps {
  password: string
  className?: string
}

export function PasswordStrengthMeter({ password, className }: PasswordStrengthMeterProps) {
  const strength = useMemo(() => getStrength(password), [password])
  const level = LEVELS[strength]!

  if (!password) return null

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-all duration-500",
              i <= strength ? level.color : "bg-border-default"
            )}
          />
        ))}
      </div>
      {level.label && (
        <p className={cn("text-caption font-medium transition-colors duration-300", {
          "text-danger-text": strength === 1,
          "text-warning-text": strength === 2,
          "text-info-text": strength === 3,
          "text-success-text": strength === 4,
        })}>
          {level.label}
        </p>
      )}
    </div>
  )
}
