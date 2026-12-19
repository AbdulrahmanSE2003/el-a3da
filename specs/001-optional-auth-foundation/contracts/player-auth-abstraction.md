# Contract: Internal Player-Auth Abstraction

**Feature**: `001-optional-auth-foundation`
**Applies to**: every module that needs to know whether a player is signed in.

This is the only surface features may depend on. It is deliberately tiny: two states, one function, no provider types.

---

## 1. Modules

| Path | Responsibility | Allowed imports |
| --- | --- | --- |
| `lib/auth/types.ts` | Shared types (`PlayerAuthState`, `PlayerIdentity`) | none (pure types) |
| `lib/auth/server.ts` | Server-only provider singleton; reads env; owns `isPlayerAuthConfigured()`; lazy creation | `@neon/auth/next/server`, `server-only` |
| `lib/auth/session.ts` | `getPlayerAuthState()`; maps provider session to the contract; re-exports `isPlayerAuthConfigured()` | `lib/auth/server`, `next/headers`, `server-only` |
| `app/api/auth/[...path]/route.ts` | Provider HTTP handler re-export | `lib/auth/server` |

Forbidden: importing `lib/auth/server.ts` (or `@neon/auth` directly) from any route, layout, component, game, store, or feature module. The single exception is `app/api/auth/[...path]/route.ts`, which imports `lib/auth/server` to re-export the provider handler and is the only route-level exception.

---

## 2. Types

```ts
// lib/auth/types.ts — shared, no provider imports, safe for client components
export interface PlayerIdentity {
  /** Provider-stable identity key (never displayed). Also the key for application-owned records. */
  id: string;
  /** The only profile attribute exposed by the authentication contract. */
  email: string;
}

export type PlayerAuthState =
  | { status: "guest" }
  | { status: "authenticated"; identity: PlayerIdentity };
```

Rules:

- Exactly two states. No `"loading"`, no `"error"`, no roles, no entitlements, no feature flags.
- No provider objects, session tokens, expiry timestamps, `emailVerified`, `name`, or `image` may appear in this type.
- **Profile fields are retained, not exposed.** The provider row may hold `name` and `image` (standard Google profile scope) for future features; they are absent here so the access-system contract stays minimal and tolerant of missing values. Adding them requires a spec change and a separate explicit accessor.
- Adding a third state requires a spec change; it would alter every consumer.

---

## 3. Functions

```ts
// lib/auth/server.ts — server-only (env owner)
export function isPlayerAuthConfigured(): boolean;

// lib/auth/session.ts — server-only (public abstraction surface)
export { isPlayerAuthConfigured } from "./server";
export async function getPlayerAuthState(): Promise<PlayerAuthState>;
```

### `isPlayerAuthConfigured()`

- `true` only when both `NEON_AUTH_BASE_URL` and `NEON_AUTH_COOKIE_SECRET` are present and valid (secret length >= 32).
- Synchronous and side-effect free; must not throw when env is missing.

### `getPlayerAuthState()`

| Condition | Result |
| --- | --- |
| Auth not configured | `{ status: "guest" }` — without attempting a provider call |
| No provider session cookie | `{ status: "guest" }` — without a network call |
| Valid session | `{ status: "authenticated", identity: { id, email } }` |
| Expired / revoked / invalid session | `{ status: "guest" }` |
| Provider throws, times out, or returns malformed data | `{ status: "guest" }`, server-side `console.error` with a bracketed tag |

**Guarantees**

1. **Never throws** to callers — a provider outage cannot break a page, game, or action (FR-009).
2. **Never redirects** — redirects belong to a future access system, not to authentication state (FR-001, FR-002).
3. **Never writes cookies** — cookie mutation happens only in the provider handler; RSC calls are read-only, so a read here does not renew the session (see §5).
4. **Never performs access decisions** — the function reports identity only (FR-006).
5. **Guest is the default** for every ambiguity.

---

## 4. Consumer rules

- Read state as close to the UI/data that needs it as possible, in a **leaf Server Component**; never call `getPlayerAuthState()` in a layout (Next guide: layout checks do not re-run on navigation and delay streaming).
- Wrap auth-aware server leaves in `<Suspense>` so the rest of the page streams and static siblings stay static.
- In the Foundation Phase there is no UI and no client state. In the UI Phase (gated) a single client-only null observer may mount in the platform layout and consume the SDK session hook; it must render nothing, never gate, and never delay render. No other client mirroring of auth state is allowed.
- Games, content, the party roster, and content sync must not consume this module at all — they are guest-first by definition.

---

## 5. Session renewal boundary

- The provider's session model uses Better Auth defaults (assumed 7-day `expiresIn` and 1-day `updateAge`, **not configurable through the Neon Console, CLI, or API**); both remain an assumption until verified via `expiresAt` on a real session during T019/T028.
- `getPlayerAuthState()` observes state only. Because React Server Component reads cannot set cookies, it cannot extend the session; renewal becomes effective when the browser receives a refreshed cookie from `/api/auth/*`.
- The application must not implement timers, cookie arithmetic, or an `expiresIn`/`updateAge` equivalent.

---

## 6. Deletion boundary (future scope)

- Account deletion is **not part of this feature** (`spec.md` Future Scope), and this contract exposes no deletion function.
- The identity `id` is the key a future deletion feature would need for application-owned records.
- Preserved intent: deleting a player has two owners — the provider removes identity/session/account rows, and the application removes the records it owns. No caller may assume one covers the other.
- Copies of shared data already cached on another player's device cannot be recalled; this is accepted.
- No application-owned player records exist today, so no deletion routine is defined or implemented here.

---

## 7. Future extension point (documented, not implemented)

A future Feature Access System may add a policy function that consumes `PlayerAuthState`, for example:

```ts
// illustrative only — belongs to the access feature, not to lib/auth
type AccessDecision = { allowed: true } | { allowed: false; reason: "sign-in-required" | "not-entitled" };
```

- The decision type and policy live outside `lib/auth`.
- Individual features must not import provider code or hard-code access rules.
- This contract intentionally does not define entitlements, roles, or gating now.

---

## 8. Acceptance checks for this contract

| ID | Check |
| --- | --- |
| C1 | With auth env absent, `getPlayerAuthState()` resolves to `guest` and performs no provider call |
| C2 | With no session cookie, it resolves to `guest` without a network call |
| C3 | A simulated provider error resolves to `guest` (never rejects) |
| C4 | A valid session yields only `id` and `email`; `name`/`image`/`emailVerified` never appear |
| C5 | `lib/auth/types.ts` imports nothing |
| C6 | A source grep (excluding `package.json`, `pnpm-lock.yaml`, and `node_modules/`) finds `@neon/auth` only under `lib/auth/**` and `app/api/auth/**` |
| C7 | No `expiresIn`, `updateAge`, or session-expiry arithmetic exists in application code |