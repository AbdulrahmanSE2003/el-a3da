"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Highlighter marker behind heading text. The stroke grows from the right
 * (RTL reading direction) the first time it scrolls into view.
 */
export function Mark({
  children,
  className,
  delay = 0.3,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <span className={cn("relative isolate inline-block", className)}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.38em] origin-right rounded-full bg-accent-theme/45"
      />
      {children}
    </span>
  )
}
