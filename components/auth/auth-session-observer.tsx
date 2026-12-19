"use client"

import { usePlayerSessionRefresh } from "@/lib/auth/client"

/**
 * Auth session observer.
 *
 * Renders null. Mounts in `app/(platform)/platform/layout.tsx` to:
 * 1. Call `usePlayerSession()` once (via `usePlayerSessionRefresh` which uses it internally)
 * 2. Set up background session refresh on visibility change and focus (throttled to 1/hour)
 *
 * Must not redirect, gate, render a loading wall, call `cookies()`, `headers()`,
 * or `connection()`, or await a session. Platform and marketing routes must
 * keep their static classification.
 */
export function AuthSessionObserver(): null {
  usePlayerSessionRefresh()
  return null
}