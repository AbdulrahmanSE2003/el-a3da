"use client"

import { useEffect } from "react"

import Lenis from "lenis"

/**
 * Slow, controlled scrolling for the marketing pages only.
 *
 * - `wheelMultiplier: 0.8` makes each wheel notch scroll less, so the page
 *   moves in bigger, slower steps ("a bit heavy").
 * - No `duration`/`easing` and `lerp: 0` make each scroll jump instant:
 *   Lenis scrolls to the target immediately instead of gliding.
 * - `syncTouch: true` keeps touch scrolling smooth in the same instant way.
 * - Lenis `respectReducedMotion` (default true) disables smoothing when the
 *   user prefers reduced motion, so native scrolling is kept.
 *
 * Framer Motion scroll reveals (`whileInView` / `useScroll`) stay in sync
 * because Lenis drives the window scroll (native scroll events still fire).
 */
export function MarketingLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0,
      wheelMultiplier: 0.8,
      syncTouch: true,
      autoRaf: true,
    })
    return () => lenis.destroy()
  }, [])
  return null
}
