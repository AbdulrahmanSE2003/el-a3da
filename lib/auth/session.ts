import "server-only"

import { mapPlayerSession } from "./session-mapper"
import { cookies } from "next/headers"
import {
  getAuth,
  isPlayerAuthConfigured,
  PLAYER_SESSION_COOKIE_NAME,
} from "./server"
import type { PlayerAuthState } from "./types"

/**
 * Internal player-auth abstraction.
 *
 * Maps provider sessions to the two-state contract. Fails open to Guest on
 * any ambiguity. The optional `dependencies` parameter exists only as a test
 * seam for the contract suite; every production call site uses
 * `getPlayerAuthState()` with no arguments.
 */

export { isPlayerAuthConfigured } from "./server"

interface PlayerAuthDependencies {
  isConfigured(): boolean
  hasSessionCookie(): Promise<boolean>
  getSession(): Promise<unknown>
}

async function hasCookie(): Promise<boolean> {
  const store = await cookies()
  return store.has(PLAYER_SESSION_COOKIE_NAME)
}

async function fetchSession(): Promise<unknown> {
  const { data, error } = await getAuth().getSession()
  if (error) throw error
  return data
}

const defaultDependencies: PlayerAuthDependencies = {
  isConfigured: isPlayerAuthConfigured,
  hasSessionCookie: hasCookie,
  getSession: fetchSession,
}

export async function getPlayerAuthState(
  dependencies: PlayerAuthDependencies = defaultDependencies
): Promise<PlayerAuthState> {
  if (!dependencies.isConfigured()) {
    return { status: "guest" }
  }

  try {
    if (!(await dependencies.hasSessionCookie())) return { status: "guest" }
    return mapPlayerSession(await dependencies.getSession())
  } catch (error) {
    console.error("[player-auth] failed to read the provider session", error)
    return { status: "guest" }
  }
}
