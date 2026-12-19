import "server-only"

import { createNeonAuth } from "@neon/auth/next/server"

/**
 * Server-only Neon Auth provider module.
 *
 * This is the only module that reads `NEON_AUTH_*` environment variables and
 * instantiates the provider. Instantiation is lazy so an unconfigured app stays
 * guest-only (FR-007). Env is read only here.
 */

export const PLAYER_SESSION_COOKIE_NAME = "__Secure-neon-auth.session_token"

type AuthClient = ReturnType<typeof createNeonAuth>

let authClient: AuthClient | null = null

function createAuth(): AuthClient {
  const baseUrl = process.env.NEON_AUTH_BASE_URL
  const secret = process.env.NEON_AUTH_COOKIE_SECRET

  if (!baseUrl || !secret) {
    throw new Error(
      "NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET must be set"
    )
  }

  return createNeonAuth({
    baseUrl,
    cookies: {
      secret,
      sessionDataTtl: 300,
    },
  })
}

export function getAuth(): AuthClient {
  if (!authClient) {
    authClient = createAuth()
  }
  return authClient
}

export function isPlayerAuthConfigured(): boolean {
  const baseUrl = process.env.NEON_AUTH_BASE_URL
  const secret = process.env.NEON_AUTH_COOKIE_SECRET
  return Boolean(baseUrl && secret && secret.length >= 32)
}
