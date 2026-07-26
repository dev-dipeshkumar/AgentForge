"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { motion, HTMLMotionProps } from "framer-motion"
import { cva, type VariantProps } from "class-variance-authority"
import { hoverScale } from "@/shared/animations"

import { cn } from "@/shared/utils/cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-bg-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-brand-primary text-text-primary shadow-brand-glow hover:bg-brand-hover border border-brand-hover",
        destructive:
          "bg-danger-bg text-danger-text border border-danger-bg hover:border-danger-text",
        outline:
          "border border-border-default bg-transparent hover:bg-bg-elevated hover:border-border-strong",
        secondary:
          "bg-bg-surface border border-border-subtle text-text-primary hover:bg-bg-elevated",
        ghost: "hover:bg-bg-elevated hover:text-text-primary",
        link: "text-brand-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-caption",
        lg: "h-12 rounded-lg px-8 text-h3",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  withMotion?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, withMotion = true, ...props }, ref) => {
    const Comp = asChild ? Slot : (withMotion ? motion.button : "button")
    
    // Type assertion needed because motion.button has different props than a standard button
    const motionProps = withMotion ? hoverScale : {}

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...motionProps}
        {...(props as any)}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
