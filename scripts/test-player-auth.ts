#!/usr/bin/env tsx
/**
 * test-player-auth â€” pure contract tests for the internal player-auth abstraction.
 *
 * Covers every acceptance check in contracts/player-auth-abstraction.md Â§8.
 * Runs with `--conditions=react-server` so `server-only` does not throw.
 *
 * Usage:
 *   pnpm test:auth
 */

import { promises as fs } from "node:fs"
import { dirname, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))

let passed = 0
let failed = 0

function check(label: string, ok: boolean, detail = "") {
  passed += ok ? 1 : 0
  failed += ok ? 0 : 1
  console.log(`  ${ok ? "âœ“" : "âœ—"} ${label}${detail ? ` â€” ${detail}` : ""}`)
}

function equal<T>(label: string, actual: T, expected: T) {
  const actualJson = JSON.stringify(actual)
  const expectedJson = JSON.stringify(expected)
  check(
    label,
    actualJson === expectedJson,
    actualJson === expectedJson
      ? ""
      : `expected ${expectedJson}, got ${actualJson}`
  )
}

const NEON_AUTH = ["@neon", "auth"].join("/")

async function runTests() {
  // ---- C5: types.ts has no imports ----
  const typesPath = resolve(__dirname, "../lib/auth/types.ts")
  const typesSource = await fs.readFile(typesPath, "utf8")
  const hasImport = /^\s*(import|export\s+\{.*\}\s+from|require\()/m.test(
    typesSource
  )
  check("C5: types.ts has no imports", !hasImport)

  // ---- C7: no expiresIn/updateAge in auth source ----
  async function scanForExpiry(root: string) {
    const offenders: string[] = []
    async function walk(dir: string) {
      const entries = await fs.readdir(dir, { withFileTypes: true })
      for (const e of entries) {
        const full = resolve(dir, e.name)
        if (e.isDirectory()) {
          if (
            ![
              ".next",
              ".git",
              ".turbo",
              "coverage",
              "specs",
              "public",
              "node_modules",
            ].includes(e.name)
          ) {
            await walk(full)
          }
        } else if (/\.(ts|tsx|mts|cts|js|jsx|mjs|cjs)$/.test(e.name)) {
          const text = await fs.readFile(full, "utf8")
          if (/\b(expiresIn|updateAge)\b/.test(text)) {
            offenders.push(relative(process.cwd(), full))
          }
        }
      }
    }
    await walk(root)
    return offenders
  }

  const expiryOffenders = await scanForExpiry(resolve(__dirname, "../lib/auth"))
  const expiryOffenders2 = await scanForExpiry(
    resolve(__dirname, "../app/api/auth")
  )
  const allExpiryOffenders = [...expiryOffenders, ...expiryOffenders2]
  check(
    "C7: no expiresIn/updateAge in lib/auth or app/api/auth",
    allExpiryOffenders.length === 0,
    allExpiryOffenders.join(", ")
  )

  // ---- C6: @neon/auth import isolation ----
  async function grepNeonAuth(root: string) {
    const offenders: string[] = []
    async function walk(dir: string) {
      const entries = await fs.readdir(dir, { withFileTypes: true })
      for (const e of entries) {
        const full = resolve(dir, e.name)
        if (e.isDirectory()) {
          if (
            ![
              ".next",
              ".git",
              ".turbo",
              "coverage",
              "specs",
              "public",
              "node_modules",
            ].includes(e.name)
          ) {
            await walk(full)
          }
        } else if (/\.(ts|tsx|mts|cts|js|jsx|mjs|cjs)$/.test(e.name)) {
          const text = await fs.readFile(full, "utf8")
          // match import/require of @neon/auth (not in comments/strings only)
          const re = new RegExp(
            `(import|require\\s*\\(\\s*['\"])\\s*${NEON_AUTH.replace("/", "\\/")}\\b`
          )
          if (re.test(text) || /(?:from\s*|import\s*(?:\(\s*)?|require\s*\(\s*)["']@neon\/auth(?:\/|["'])/.test(text)) {
            offenders.push(relative(process.cwd(), full).replaceAll("\\", "/"))
          }
        }
      }
    }
    await walk(root)
    return offenders
  }

  const allOffenders = await grepNeonAuth(resolve(__dirname, ".."))
  const disallowed = allOffenders.filter(
    (f) => !f.startsWith("lib/auth/") && !f.startsWith("app/api/auth/")
  )
  check(
    "C6: @neon/auth only under lib/auth/** and app/api/auth/**",
    disallowed.length === 0,
    disallowed.join(", ")
  )

  // ---- Dynamic import of the module under test ----
  const { getPlayerAuthState } = await import("@/lib/auth/session")

  // ---- C1: auth not configured -> guest, no provider call ----
  // Use injected dependencies to prove no cookie/provider access
  await checkC1(getPlayerAuthState)

  // Also test real path with env deleted
  const oldBase = process.env.NEON_AUTH_BASE_URL
  const oldSecret = process.env.NEON_AUTH_COOKIE_SECRET
  delete process.env.NEON_AUTH_BASE_URL
  delete process.env.NEON_AUTH_COOKIE_SECRET
  try {
    const result = await getPlayerAuthState()
    equal("C1 (real): unconfigured -> guest", result, { status: "guest" })
    const route = await import("../app/api/auth/[...path]/route")
    const session = await route.GET(new Request("https://local.invalid/api/auth/get-session"), {
      params: Promise.resolve({ path: ["get-session"] }),
    })
    equal("Guest session endpoint", await session.json(), null)
    const login = await route.POST(new Request("https://local.invalid/api/auth/sign-in/email", { method: "POST" }), {
      params: Promise.resolve({ path: ["sign-in", "email"] }),
    })
    equal("Unconfigured login is unavailable", login.status, 503)
  } finally {
    if (oldBase) process.env.NEON_AUTH_BASE_URL = oldBase
    if (oldSecret) process.env.NEON_AUTH_COOKIE_SECRET = oldSecret
  }

  // ---- C2: no session cookie -> guest, no network call ----
  const resultC2 = await getPlayerAuthState({
    isConfigured: () => true,
    hasSessionCookie: async () => false,
    getSession: async () => {
      throw new Error("should not be called")
    },
  })
  equal("C2: no cookie -> guest", resultC2, { status: "guest" })

  // ---- C3: provider error -> guest, never rejects, logs ----
  const originalError = console.error
  let logged = ""
  console.error = (...args: unknown[]) => {
    logged = args.map(String).join(" ")
  }
  try {
    const resultC3 = await getPlayerAuthState({
      isConfigured: () => true,
      hasSessionCookie: async () => true,
      getSession: async () => {
        throw new Error("provider down")
      },
    })
    equal("C3: provider error -> guest", resultC3, { status: "guest" })
    check("C3: logs bracketed tag", logged.includes("[player-auth]"))
  } finally {
    console.error = originalError
  }

  // ---- C4: valid session -> only id + email ----
  const resultC4 = await getPlayerAuthState({
    isConfigured: () => true,
    hasSessionCookie: async () => true,
    getSession: async () => ({
      session: { id: "sess-1" },
      user: {
        id: "user-123",
        email: "test@example.com",
        name: "Test User",
        image: "https://img",
        emailVerified: true,
      },
    }),
  })
  if (resultC4.status === "authenticated") {
    const keys = Object.keys(resultC4.identity).sort()
    equal("C4: identity keys", keys, ["email", "id"])
    equal("C4: identity values", resultC4.identity, {
      id: "user-123",
      email: "test@example.com",
    })
  } else {
    check("C4: returns authenticated", false)
  }

  console.log(
    failed === 0
      ? `\nALL ${passed} CHECKS PASSED\n`
      : `\n${failed} CHECK(S) FAILED (${passed} passed)\n`
  )
  process.exitCode = failed === 0 ? 0 : 1
}

async function checkC1(
  getPlayerAuthState: typeof import("@/lib/auth/session").getPlayerAuthState
) {
  const called: string[] = []
  const result = await getPlayerAuthState({
    isConfigured: () => false,
    hasSessionCookie: async () => {
      called.push("hasSessionCookie")
      return true
    },
    getSession: async () => {
      called.push("getSession")
      return {}
    },
  })
  equal("C1 (injected): unconfigured -> guest", result, { status: "guest" })
  check("C1: no cookie call", !called.includes("hasSessionCookie"))
  check("C1: no provider call", !called.includes("getSession"))
}

runTests().catch((e) => {
  console.error(e)
  process.exit(1)
})
