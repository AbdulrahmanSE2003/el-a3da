# Phase 1 Data Model: Optional Authentication Foundation

**Feature**: `001-optional-auth-foundation`
**Date**: 2026-12-13

This document describes the **logical** model the application reasons about, and states exactly where each piece physically lives. It does not invent tables: the provider owns identity, the application owns none of it in this phase.

---

## 1. Ownership boundary

| Layer | Owner | App access |
| --- | --- | --- |
| `neon_auth` schema (users, sessions, accounts, verification records) | Neon Auth (Managed Better Auth) — provisioned and upgraded by Neon on the `dev` branch | Read/write **only** through the provider SDK; never SQL |
| `public` schema (`content_sets`, `questions`, `feedback`, `feedback_attachments`, `notes`) | This application (`db/migrations/`) | Unchanged by this feature |
| Future application tables that reference a player (not in this feature) | This application | Must reference the provider user id; a future deletion feature must join the deletion routine |
| Browser-local state (`qa3da-party`, `qa3da-content`, theme/sound keys) | The browser | Never linked to an identity |

Neon's enable response documents `schema_name: "neon_auth"` and a synced projection table (`users_sync`) alongside the Better Auth core tables. The provider may evolve that schema; the application must not depend on internal table names or columns. Because `neon_auth` lives inside the branch's database and is cloned when branching, enabling Auth on `dev` adds auth schema and data inside `dev` — test users must be cleaned before forking important branches from `dev`, and preview deployments must never branch from `production`.

**Hard rule**: this feature adds **no** `public` tables, **no** migrations, and **no** direct `neon_auth` queries.

---

## 2. Logical entities

### 2.1 Guest

- **Definition**: any request with no valid player session — including visitors who never signed in, signed-out players, expired sessions, and **every request made while the provider is unconfigured or unavailable** (fail-open).
- **Fields**: none. Guests are represented by the absence of an identity.
- **Invariant**: a guest is a first-class participant. No route, layout, or game may require identity (FR-001, FR-002, SC-001).

### 2.2 Player Identity (Account)

| Attribute | Type | Source | Exposure | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | provider `user.id` | application contract | Stable identity key; also the key application-owned records must use |
| `email` | string | provider `user.email` | application contract | Unique; used for linking on verified matches |
| `emailVerified` | boolean | provider | **not** exposed | Determines whether linking may occur; consumed by the provider only |
| `name` | string (optional) | provider (Google, standard profile scope) | **not** part of the auth contract | Retained by the provider for future display/personalization features; may be absent |
| `image` | string (optional) | provider (Google, standard profile scope) | **not** part of the auth contract | URL retained for future features; may be absent or become unreachable |
| `createdAt` / `updatedAt` | timestamp | provider | not exposed | Provider-internal |

- **Uniqueness**: one identity per verified email address. Email/password plus Google identities that share a verified email resolve to one identity (FR-014); an unverified email never triggers linking.
- **Lifecycle**: created on sign-up (email/password or first Google sign-in) and verified via email. Account deletion is future scope (`spec.md` Future Scope) and is not part of this feature.
- **Profile-data rule**: `name` and `image` are permitted retention (FR-013, FR-017) but are deliberately outside `PlayerAuthState`. A future feature that needs them reads them through a separate, explicit accessor rather than widening the authentication contract. No additional scopes or profile input are introduced.

### 2.3 Player Auth Session

| Attribute | Type | Source | Exposure | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | provider `session.id` | not exposed | Never used as a player-facing identifier |
| `userId` | string | provider | not in `PlayerAuthState` | Same value as `PlayerIdentity.id`; links the session to the identity |
| `expiresAt` | timestamp | provider | not exposed | Under Better Auth defaults, assumed to be set to *creation + 7 days* and *refresh time + 7 days* on renewal (unverified until T019/T028) |
| `ipAddress`, `userAgent` | string | provider | not exposed | Provider-internal; not surfaced |
| session token | opaque | provider cookie (`__Secure-neon-auth.session_token` in secure contexts) | **never** exposed to app code | Stays in the HTTP cookie layer |

**Session timing** (Better Auth defaults, **not configurable via Neon Console, CLI, or API**; treated as an assumption until verified via `expiresAt` on a real session in T019/T028):

| Concept | Value | Behaviour |
| --- | --- | --- |
| Expiration period (`expiresIn`) | Assumed 7 days | A session is invalid once `now > expiresAt` |
| Update / refresh interval (`updateAge`) | Assumed 1 day | When the session is used and at least this interval has elapsed, `expiresAt` is assumed to move to *now + 7 days* |
| Session-data cache TTL (`sessionDataTtl`) | 300 s | Signed cache of session data; unrelated to lifetime |

- **Independence**: gameplay never reads session state. A session starting, expiring, or being revoked mid-play has zero effect on a running game (edge case in spec).
- **Renewal surface**: the provider refreshes the session when it is used through its endpoints; the refreshed cookie reaches the browser only in a response. React Server Component reads cannot write cookies, so a player's cookie lifetime advances only when the browser calls `/api/auth/*` (the UI Phase, Phase 4). Under Better Auth defaults, an idle player is assumed to expire 7 days after the last refresh — the same rule, observed at the cookie layer once verified in T019/T028.
- **Explicit sign-out**: ends the current session; the player continues as a Guest.
- **No custom logic**: the application implements no timers, no expiry arithmetic, and no cookie rewriting for sessions.

### 2.4 Account Link

- **Definition**: the association between an identity and a sign-in method.
- **Attributes**: `userId`, `providerId` (`"credential"` for email+password, `"google"` for Google OAuth), `accountId`, provider-specific credential data (never read by the app).
- **Rules**: maintained entirely by the provider. The application never creates, lists, or removes links; it only observes the resulting identity (FR-014). Deletion removes these rows as part of provider-side user deletion.
- **Failure mode**: attempting to create a password account for an email that already belongs to a Google identity is rejected by the provider; the player signs in with the existing method instead. This is expected behaviour, not an app error path.

### 2.5 Verification artifact

- **Definition**: short-lived, provider-issued proof used for email verification, password reset, and (in a future deletion feature) deletion confirmation.
- **Attributes**: identifier (email, or `delete-account-<token>` for a future deletion feature), expiry, single-use token.
- **Rules**: never stored, logged, or forwarded by the application. Delivery is the provider's email pipeline (research R4).
- **Deletion caveat (future scope)**: provider user deletion does not remove these provider-internal rows; they are expiry-bound and outside application control.

### 2.6 Player-Associated Game Data (application-owned, future)

- **Definition**: application records tied to a player identity — scores, match history, and records shared with other players.
- **Owner**: this application, in the `public` schema.
- **Key**: the provider user id as an opaque string. The application does not create a local user table and does not duplicate provider identity data.
- **Existence today**: **none**. No table in `db/migrations/` references a user or account; the party roster is device-local.
- **Deletion rule (future scope)**: none of this data exists today. The preserved intent is that every such record would be removed if the account were deleted, even though other players then lose the corresponding entries from their histories. A future feature that stores player-linked records must join the deletion routine and be reviewed against the future SC-007 before shipping.
- **Out of control**: copies already delivered to another player's device cannot be recalled; the spec accepts this.

---

## 3. Application contract shape

```text
PlayerAuthState =
  | { status: "guest" }
  | { status: "authenticated"; identity: { id: string; email: string } }
```

- Exactly two states. No roles, no entitlements, no feature flags, no provider objects.
- Produced only by `getPlayerAuthState()` in `lib/auth/session.ts`; every other module consumes it.
- `name` and `image` are intentionally absent. They exist on the provider row for future features, not in the authentication contract (research R13).
- Any provider failure, missing configuration, or malformed response maps to `{ status: "guest" }` and logs server-side (FR-009).

---

## 4. State transitions

| From | Event | To | Guarantee |
| --- | --- | --- | --- |
| Guest | Provider unconfigured | Guest | No error, no request attempt, no dynamic rendering |
| Guest | Successful sign-in | Authenticated | Games keep running unchanged |
| Guest | Failed/cancelled sign-in | Guest | No error wall, no blocked gameplay |
| Guest | Provider outage during session read | Guest | Guest experience unaffected |
| Authenticated | Session used after the assumed 1-day `updateAge` interval | Authenticated | `expiresAt` moves to now + 7 days (to be verified in T019/T028) |
| Authenticated | Assumed 7-day `expiresIn` passes without refresh | Guest | Mid-game continues as guest (to be verified in T028) |
| Authenticated | Explicit sign-out | Guest | Non-blocking |
| Guest | Email+password sign-up | Unverified identity | Verification required before the account is usable |
| Unverified | Verification completed | Verified identity | Enables linking on later OAuth sign-in |
| Authenticated (password) | Google sign-in, same verified email | Same identity | Automatic link; no duplicate account |
| Authenticated (Google) | Password sign-up with same email | Rejected by provider | Player uses the existing method |
| Authenticated | Account deletion (future scope) | Guest | Not implemented in this feature; a future deletion feature would remove provider rows and application-owned records |

---

## 5. Account deletion (future scope — not this feature)

Account deletion is **not part of this feature** (`spec.md` Future Scope). Provider identity deletion and its cascade are unverified, so no step, routine, table, or UI is defined here. This section is retained only to preserve the future intent and prevent a future feature from misattributing ownership.

Preserved future intent (— two owners, one user action):

| Data | Owner | Would be removed by |
| --- | --- | --- |
| User row, session rows, account (sign-in method) rows | Provider (`neon_auth`) | Provider user deletion, once its availability is verified |
| Verification records | Provider (`neon_auth`) | Not removed by user deletion; provider-internal and expiry-bound |
| Scores, match history, shared game records | Application (`public` schema) | An application-owned routine keyed by the provider user id — none exists and none is built in this feature |
| Device-local roster and content cache | Browser | Not identity-scoped; unaffected by account deletion |

Future rules (binding only for a future deletion feature):

- Provider deletion never removes application-owned records, and application deletion never removes provider rows.
- No application-owned player records exist today, so there is currently nothing for an application routine to delete.
- Any future feature that stores player-linked records must join the deletion routine and be reviewed against the future SC-007 before shipping.
- Copies cached on another player's device are outside the application's control and are accepted as a limitation.

---

## 6. Data volume and scale

- Accounts are opt-in; guests remain the default. Expected account volume is small relative to traffic.
- Server-side session reads add no per-request cost for guests: `getPlayerAuthState()` short-circuits to `Guest` when no provider session cookie is present or auth is unconfigured. The UI Phase's client observer may add at most one throttled browser call per platform-shell mount (not per route navigation) when a session may exist.
- No pagination, caching layer, or analytics table is introduced.
- A future deletion feature's cost would be proportional to a player's own records plus the shared records they originated; no global scan is designed in this feature.

---

## 7. Data categories, intended uses, and deferred disclosures (FR-017)

| Category | Source | Stored where | Intended use |
| --- | --- | --- | --- |
| Provider user id | Provider | `neon_auth`; referenced by future application records | Identity key and record ownership |
| Email address | Player (sign-up) or Google | `neon_auth` | Sign-in, linking on verified email, verification and password recovery |
| Display name | Google (standard profile scope) | `neon_auth` | Retained for possible future display/personalization; not used today |
| Profile image URL | Google (standard profile scope) | `neon_auth` | Retained for possible future display; not used today |
| Session metadata (IP, user agent, timestamps) | Provider | `neon_auth` | Provider session integrity; never surfaced by the application |
| Player-associated game data | Application | `public` (future) | Future gameplay continuity and history; a future deletion feature would delete it with the account |

- No data outside these categories is collected, and no OAuth scope beyond standard profile and email is requested.
- Consent wording, privacy-policy text, retention periods for provider-internal artifacts, and any export process are **explicitly deferred** to launch readiness. They are not decided here.
- `app/(marketing)/privacy/page.tsx:49-50` currently states that only one admin cookie exists and that it is "not a player account"; that becomes false once player sessions ship and must be updated before launch.
