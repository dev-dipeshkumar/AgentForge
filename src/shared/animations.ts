import { Variants } from "framer-motion"

// ── Shared Easings ──────────────────────────────────────────────
export const easings = {
  // Snappy, energetic curve for interactive elements
  spring: "easeInOut" as const,
  // Smooth, elegant entrance (Apple/Linear style)
  smooth: "easeOut" as const,
  // Standard ease out
  out: "easeOut" as const,
}

// ── Component Transitions ───────────────────────────────────────

/**
 * For staggered lists, cards, and grid items.
 * Rises gently from the bottom with a smooth deceleration.
 */
export const cardEntrance: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: easings.smooth }
  }
}

/**
 * For modals, dialogs, and command palettes.
 * Scales up slightly while fading in for a 3D pop effect.
 */
export const modalEntrance: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: -10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.3, ease: easings.smooth }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95, 
    y: 10,
    transition: { duration: 0.2, ease: easings.out }
  }
}

/**
 * For interactive elements like buttons and cards on hover.
 */
export const hoverScale = {
  whileHover: { scale: 1.02, transition: { duration: 0.2, ease: easings.spring } },
  whileTap: { scale: 0.98, transition: { duration: 0.1 } }
}

/**
 * For page transitions (fast crossfade)
 */
export const pageFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "linear" } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "linear" } }
}
