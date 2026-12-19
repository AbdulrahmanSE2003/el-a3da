"use client"

import { createAuthClient } from "@neon/auth/next"
import { useEffect } from "react"
import { mapPlayerSession } from "./session-mapper"
import { createSessionRefresh } from "./refresh"
import type { PlayerAuthState } from "./types"

/**
 * Neon Auth client for the browser.
 *
 * `createAuthClient()` from `@neon/auth/next` takes no options and needs no
 * React provider. It reads the auth base URL from the environment automatically.
 */
export const authClient = createAuthClient()

/**
 * Narrow hook that maps the provider session to our two-state contract.
 *
 * Returns `{ status: "guest" }` or `{ status: "authenticated", identity: { id, email } }`.
 * No `name`, `image`, `emailVerified`, tokens, or timestamps are exposed.
 */
export function usePlayerSession(): PlayerAuthState {
  return mapPlayerSession(authClient.useSession().data)
}

export async function signOutPlayer() {
  const { error } = await authClient.signOut()
  if (error) throw error
}

const refresh = createSessionRefresh(() => authClient.getSession())

/**
 * Background session refresh on visibility change and focus.
 *
 * Calls `GET /api/auth/get-session` at most once per hour when a session may
 * exist. No timers, no expiry arithmetic, no cookie rewriting, no gate or
 * render delay. This is the renewal surface (T020).
 */
export function usePlayerSessionRefresh(): void {
  const hasSession = usePlayerSession().status === "authenticated"

  useEffect(() => {
    if (!hasSession) return

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refresh()
      }
    }

    const onFocus = () => {
      refresh()
    }

    document.addEventListener("visibilitychange", onVisibilityChange)
    window.addEventListener("focus", onFocus)

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("focus", onFocus)
    }
  }, [hasSession])
}