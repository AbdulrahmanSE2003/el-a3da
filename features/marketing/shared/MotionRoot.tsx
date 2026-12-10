"use client"

import { MotionConfig } from "framer-motion"
import type { ReactNode } from "react"

/**
 * Respects the user's "reduce motion" preference for every marketing
 * animation. Server components passed as children stay server components.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
