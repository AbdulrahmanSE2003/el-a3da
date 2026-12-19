# Implementation Plan: Optional Authentication Foundation

**Branch**: `001-optional-auth-foundation` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-optional-auth-foundation/spec.md`

**Note**: This command produces design artifacts only. It does not enable Neon Auth, run migrations, install providers, create UI, or modify application code.

**Phase vocabulary**: *Specification* = these design artifacts. *Foundation Phase* = Phases 1-3 (T001-T014): setup, provider boundary, contract, and guest regression with auth disabled; no provider enablement and no UI. *UI Phase* = Phase 4 (T015-T033): optional sign-in UI and session integration, gated by enablement approval and, for T021-T025 and their dependent validations T027, T030, and T033, the Impeccable design phase. *Polish* = Phases 5-6. *Future scope* = deferred work not planned here (account deletion, player records). Later uses of "this phase" mean the Foundation Phase unless explicitly qualified.

## Summary

Add an **optional, provider-isolated player authentication foundation** using Neon Auth (Managed Better Auth) on the existing Neon `dev` branch, while every existing game, content route, and the local party roster continue to work for guests with zero authentication work.

The foundation consists of four things, plus one explicit deferral:

1. A **server-only provider module** (`lib/auth/server.ts`) that instantiates Neon Auth lazily and never leaks provider types into features.
2. A **thin provider API handler** (`app/api/auth/[...path]/route.ts`) exposing the provider's own HTTP surface.
3. A **single internal abstraction** (`lib/auth/session.ts` + `lib/auth/types.ts`) that maps provider sessions to `Guest | Authenticated`, fails open to `Guest`, and is the only thing features may import.
4. **Contract documentation and pure-Node tests** for that abstraction (guest fallback, shape, isolation).
5. **Account deletion is deferred, not implemented**: provider identity deletion and its cascade are unverified, so deletion is explicitly out of scope. The preserved future intent is to remove the provider identity and all application-owned player-associated records, including shared records, subject to a verified provider strategy.

Explicitly excluded from the Foundation Phase: UI, sign-in entry points, protective middleware, Feature Access rules, account deletion, database migrations, and any change to administrator authentication.

## Technical Context

**Language/Version**: TypeScript 5 (strict), Node.js >= 20.19 (the installed `@neon/auth` requires `>=20.19.0`; `package.json` currently declares `>=20.9.0` and must be raised when implementation starts)

**Framework**: Next.js 16.5.1 installed (App Router, `proxy.ts`, Server Components, Server Actions), React 19.2.8

**Primary Dependencies**: `@neon/auth@0.8.2` (`createNeonAuth`, `auth.handler()`), which declares `better-auth@~1.7.12` (resolved 1.7.30 in the current lockfile); `@neondatabase/serverless` remains the content database client

**Storage**: Neon PostgreSQL. Player identity/session/account rows live in the **provider-managed `neon_auth` schema** inside the `dev` branch database. Enabling Auth on `dev` adds auth schema/data inside `dev`, so test users must be cleaned before forking important branches from `dev`. The application's `public` schema (content, feedback, notes) is untouched. No app migration is authored.

**Session model**: Better Auth defaults — assumed 7-day `expiresIn` and 1-day `updateAge` refresh interval. Neither is configurable through the Neon Console, CLI, or API, and both remain an **assumption** until verified by reading `expiresAt` from a real session during T019/T028. The application implements no timers. `cookies.sessionDataTtl` (300 s) is a **session-data cache** TTL, not the session lifetime.

**Profile data**: the provider user row may hold `name` and `image` supplied by Google under the standard profile and email scopes. The internal abstraction stays `{ id, email }`; profile fields are retained for future features and are not exposed by the auth contract during the Foundation Phase.

**Testing**: `pnpm test` (six pure-Node `tsx` suites: bomb sounds, casino engine, content registry, bulk questions, content sync, content verify). No auth tests exist today; new coverage is planned as a pure-Node contract suite. `pnpm typecheck`, `pnpm lint`, `pnpm build` remain the gates.

**Target Platform**: Node.js server runtime (`runtime = "nodejs"`), web application; no edge runtime

**Project Type**: Single Next.js web application (App Router), pnpm workspace with an unused local tokens package

**Performance Goals**: The Foundation Phase adds zero work on guest requests and no client bundle; the UI Phase adds one initial client session read per platform-shell mount plus a throttled (at most hourly) read on focus/visibility, all non-blocking; no new dynamic rendering for `/platform/*` or marketing routes; provider calls only where auth state is actually read. Auth must not block first paint of the platform shell; the measurable checks are the route-table assertion in T013/T038 (platform and marketing stay static, `/api/auth/[...path]` is dynamic) and the invariant that no layout reads request data.

**Constraints**: Guest-first (FR-001/FR-002), no UI in the Foundation Phase, no migrations, no protective middleware, no account deletion, no `NEXT_PUBLIC_*` auth variables, admin auth untouched (FR-008), provider details confined to `lib/auth/**`; the provider route handler `app/api/auth/**` is the sole route-level exception.

**Scale/Scope**: Party app with ~20 routes, small user base, accounts strictly opt-in. No high-volume auth targets.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` is still the **unfilled template** (placeholder principles, no ratified version). No project principles can be enforced from it, and none were invented. The plan therefore gates on the repository's own established rules (`AGENTS.md`, `docs/ai-instructions/architecture.md`, `component-structure-rules.md`).

**Temporary governing baseline.** Until `.specify/memory/constitution.md` is ratified, those repository documents are the documented governing baseline for this feature. This is an explicit stopgap, not a substitute constitution: no new principles are introduced, and the placeholder constitution is deliberately left unratified rather than filled in with invented rules.

| Gate | Source | Verdict |
| --- | --- | --- |
| Server-first: auth state is read server-side; client boundaries only where interactivity demands | architecture.md §2, §6 | PASS — abstraction is server-only; the Foundation Phase adds no client code, and the UI Phase adds one client-only null observer, not a provider |
| Server-only secrets; env read only inside `server-only` modules | architecture.md §2; `lib/server/db.ts` | PASS — `NEON_AUTH_*` read only in `lib/auth/server.ts` |
| Provider-managed auth schema; no app migrations | spec Background; `db/migrations/` | PASS — no `public` schema change |
| Guest access is never gated | FR-001, FR-002, SC-001 | PASS — no `auth.middleware()`, no redirects, fail-open to Guest |
| Admin authentication remains separate and intact | FR-008 | PASS — distinct module, cookie, and secret |
| No UI or feature-access rules in the Foundation Phase | spec Assumptions; US3 | PASS |
| No unnecessary abstractions | component rules §1.5 | PASS — one abstraction module, no repository/service layering |

**Post-Phase 1 re-check**: unchanged; no new gate violations introduced by the design artifacts below.

## Architecture & Integration Points

### Provider boundary

- `lib/auth/server.ts` (server-only) creates the provider singleton: `createNeonAuth({ baseUrl: process.env.NEON_AUTH_BASE_URL, cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET, sessionDataTtl: 300 } })`.
- Instantiation is **lazy and optional**: when the env vars are absent the module reports "auth not configured" and every caller sees `Guest`. This is what makes the feature additive rather than a switch that can break the app.
- `@neon/auth` may be imported **only** by `lib/auth/**` and the provider route handler (`app/api/auth/**`), which is the sole route-level exception. Application pages, games, stores, and features import `lib/auth/types` and `lib/auth/session` only.

### Route handler

- `app/api/auth/[...path]/route.ts` re-exports `auth.handler()` as `GET/POST/PUT/DELETE/PATCH`, with `export const runtime = "nodejs"` and `export const dynamic = "force-dynamic"`.
- This is the only app-authored auth endpoint. It does not gate anything and does not read app content.

### Proxy / middleware decision (critical)

Neon Auth's documented integration replaces the proxy with `auth.middleware(...)`, which **requires a session for every matched route** except `/api/auth` and auth UI paths (`node_modules/@neon/auth/NEXT-JS.md:106`). That behaviour directly violates FR-001/FR-002, so:

- `proxy.ts` stays **admin-only** with its existing named `proxy` export, matcher, and guards. No provider middleware is mounted.
- Next 16 permits a single proxy file; keeping it untouched also avoids merging two unrelated guards.
- Consequence: no request-time session renewal layer exists. See "Session policy and renewal surface" below.

### Session policy and renewal surface (FR-015, SC-008)

| Concept | Value | Owner |
| --- | --- | --- |
| Expiration period (`expiresIn`) | **Assumed 7 days** | Better Auth default; **not configurable via Neon Console, CLI, or API**; assumption until verified via `expiresAt` on a real session (T019/T028) |
| Update / refresh interval (`updateAge`) | **Assumed 1 day** | Better Auth default; **not configurable via Neon Console, CLI, or API**; assumption until verified via `expiresAt` on a real session (T019/T028) |
| Session-data cache TTL (`sessionDataTtl`) | 300 s | Configured by the application in `createNeonAuth`; a **cache** TTL, not the session lifetime |

- The provider extends `expiresAt` when the session is used through its own endpoints and the update interval has elapsed. The application implements **no** timers, cookie arithmetic, or custom expiry logic.
- Renewal is persisted by a response that carries `Set-Cookie`. React Server Component reads cannot set cookies, so `getPlayerAuthState()` reports state and never extends it.
- Therefore, under Better Auth defaults, a player is assumed to remain signed in for **7 days from the last provider response that refreshed the cookie** (unverified until `expiresAt` is observed on a real session). The UI Phase (Phase 4) supplies that refresh by reading the session through `/api/auth/*` while the player is active; until that phase lands the foundation has no renewal path, and scenario 7 of US2 must be validated there rather than assumed here.
- `sessionDataTtl` must never be presented as, or tuned to imitate, the session lifetime.

### Account deletion (future scope — not this feature)

Provider identity deletion and its cascade are unverified, so account deletion is explicitly out of scope. No investigation, ordering, schema, routine, or UI is produced here.

The preserved future intent (see `spec.md` Future Scope):

- Deletion must be permanent, player-initiated, and irreversible.
- It must remove the provider identity (user, sessions, linked sign-in methods) and every application-owned player record, including shared records, scores, and history — even though those disappear from other players' histories.
- Provider-owned rows and application-owned rows have different owners; neither mechanism may be described as covering the other.
- Provider verification artifacts remain provider-internal and expiry-bound.
- Copies already delivered to or cached on another player's device cannot be recalled; this is accepted.
- No application-owned player records exist today. Any future record feature must join the deletion routine and be reviewed against the deferred SC-007 before shipping.

`deleteUser` availability, cascade behaviour, and ordering must be verified before a future deletion feature is designed. None of that verification is part of this plan.

### Profile data boundary (FR-013, FR-017)

- The provider user row may hold `name` and `image` from Google. The product decision allows retaining them for future features.
- The internal abstraction remains `{ id, email }`. Profile fields are **not** added to `PlayerAuthState`; a future feature reads them through a separate, explicit accessor so authentication state stays minimal and provider-independent.
- Only the standard profile and email scopes are requested; no additional permissions are added, and no extra profile input is required from players.
- Data categories and intended uses are documented in `data-model.md` §2.2 and §7. Disclosure text, consent wording, and retention periods remain launch-readiness work.

### Rendering boundary

- During the **Foundation Phase**, `app/layout.tsx`, `app/(marketing)/layout.tsx`, and `app/(platform)/platform/layout.tsx` are **not modified**. They currently read no request data, and the foundation must keep that property so marketing and platform pages stay statically rendered.
- In the **UI Phase**, T018 mounts a **client-only null session observer** (`components/auth/auth-session-observer.tsx`) inside `app/(platform)/platform/layout.tsx`. It renders nothing and uses the SDK client hook; there is no React auth provider. That mount must not call `cookies()`, `headers()`, or `connection()`, must not await a session, and must not introduce request-dependent rendering or change the route table's static classification.
- Server-side auth-aware UI reads state in a **leaf Server Component** wrapped in `<Suspense>` (or behind `connection()`), per the installed Next guide (`app/guides/authentication.md:1367-1373`). Layouts must not `await cookies()`. The UI Phase's client reads happen only in interactive leaves and the mounted observer via `usePlayerSession()`; they never gate or delay render.
- `getPlayerAuthState()` is the only application function that reads the provider session cookie; it is server-only and never called from layouts. The provider SDK reads and writes the same cookies inside the provider boundary (`lib/auth/server.ts`, `app/api/auth/**`), which application code does not reach.

### Data boundary

- The app reads auth state through the provider SDK; it never queries or writes `neon_auth` tables directly, and adds no GoTrue/Better Auth tables of its own.
- `DATABASE_URL` continues to serve content only. The auth branch's connection is not used by application queries; the provider base URL is the integration point.
- Application-owned tables will reference the provider user id (a plain string) rather than duplicating provider identity rows. No such table exists in this phase.

### Configuration surface (names only, no values)

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEON_AUTH_BASE_URL` | server | Branch-scoped auth service base URL, copied from Neon Console for the specific branch (never constructed) |
| `NEON_AUTH_COOKIE_SECRET` | server | Session-data cookie signing, **>= 32 chars, different per environment, and distinct from `AUTH_SECRET`** (Windows: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`) |

`AUTH_SECRET` continues to back the admin session HMAC and the feedback upload token; it must not be reused for player auth.

### Isolation from Feature Access

The abstraction exposes **state**, not policy. No route, layout, or game imports an access rule; no feature may import `lib/auth/server.ts`. A future access system consumes `PlayerAuthState` and lives outside `lib/auth`.

## Project Structure

### Documentation (this feature)

```text
specs/001-optional-auth-foundation/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── player-auth-abstraction.md
│   └── auth-http-contract.md
├── checklists/requirements.md
└── spec.md
```

`tasks.md` is produced by `/speckit.tasks` and decomposes the phases below; the later-phase module paths are listed there as well.

### Source Code (repository root) — planned additions only

```text
app/
└── api/
    └── auth/
        └── [...path]/
            └── route.ts          # provider handler re-export (new)

lib/
└── auth/
    ├── server.ts                 # server-only provider singleton, lazy/optional (new)
    ├── session.ts                # getPlayerAuthState(): Guest | Authenticated (new)
    └── types.ts                  # shared DTOs, no provider imports (new)

scripts/
└── test-player-auth.ts           # pure-Node contract tests (new, planned)

# Existing, intentionally unchanged in the Foundation Phase:
proxy.ts                          # admin-only guard
app/(platform)/platform/layout.tsx  # unmodified in the Foundation Phase; gains the client-only null session observer in the UI phase (T018)
app/(marketing)/layout.tsx
app/(admin)/admin/layout.tsx
features/admin/server/*           # admin auth, untouched
db/migrations/                    # no auth tables
.env.example                      # gains the two variable names only
```

Planned additions in later phases (listed so tasks do not invent paths; **nothing here is designed or implemented by this plan**):

```text
lib/auth/client.ts                       # SDK client + narrow usePlayerSession() hook (UI phase)
components/auth/                         # null session observer, entry point, Google button (UI phase)
app/(platform)/platform/account/         # optional account routes (UI phase; provisional until design)
components/layout/Header.tsx             # signed-in/sign-out affordance (UI phase; modified)
docs/player-auth.md                      # boundaries, session, future-scope, measurement notes
```

Account deletion and player-record work are future scope. No deletion path, table, routine, or migration is planned here, and `db/migrations/` gains no auth or player-record file.

**Structure Decision**: The single Next.js application layout is kept. New auth code is isolated in a new cross-feature `lib/auth/` module (matching the existing `lib/content/` precedent) rather than a `features/` domain, because no UI or domain behavior is introduced and the abstraction must be usable by any future feature. The provider route handler lives under the existing `app/api/` convention.

## Open Spec Questions — Planning Treatment

| Spec item | Treatment here | Effect on this plan |
| --- | --- | --- |
| FR-011 residual (providers beyond Google) | Deferred to provider configuration | None: adding a provider later is a Console/API change; no app code depends on the provider list |
| Roles | Out of scope; belongs to the future access system | Abstraction exposes only `guest`/`authenticated`, no roles |
| Roster relationship | Out of scope; `qa3da-party` stays device-local | No schema change, no account linkage |
| Privacy disclosures and retention | Data categories and intended uses are now documented (`data-model.md` §2.2, §7); disclosure text, consent, and retention periods are explicitly launch-readiness work | Documentation task; `app/(marketing)/privacy/page.tsx:49-50` still claims a single admin cookie and "not a player account" and must be updated before launch |
| Account deletion | **Deferred to a future feature** because provider identity deletion and its cascade are unverified. Future intent: permanent removal of the provider identity and all application-owned player records, including shared records; device-cached copies remain out of scope | Removed from this plan; no task, investigation, ordering, schema, or routine here. See `spec.md` Future Scope |

## Implementation Sequence (after approval — not executed here)

1. **Contracts and types** — `lib/auth/types.ts`, tests for shape/guest defaults; raise `engines` to `>=20.19.0`.
2. **Provider module + handler** — `lib/auth/server.ts`, `app/api/auth/[...path]/route.ts`, `.env.example` names.
3. **Abstraction** — `lib/auth/session.ts` (`getPlayerAuthState`, `isPlayerAuthConfigured`) with fail-open behaviour.
4. **Enablement (separate, explicit approval)** — enable Neon Auth on `dev`, configure Google OAuth and email, verify session settings, then run provider smoke tests. Account deletion is not enabled or verified in this feature.
5. **UI Phase (Phase 4, gated)** — sign-in entry points and signed-in account display; this is also where sliding renewal becomes observable, because it supplies the client-side provider call. Account deletion is not part of this UI work.

Steps 1–3 require no Neon access and are safe to implement with auth unconfigured.

## Complexity Tracking

| Item | Why needed | Simpler alternative rejected because |
| --- | --- | --- |
| Two independent auth systems coexist (admin HMAC + Neon Auth) | FR-008 requires admin auth to remain untouched and isolated; they have different actors, lifetimes, and providers | Replacing admin auth with Neon Auth is out of scope and would risk the dashboard; unifying them would couple an 8-hour server secret to a hosted service |
| Provider-managed `neon_auth` schema (no app tables) | Neon Auth owns user/session/account/verification rows and upgrades them | Hand-rolled tables would duplicate the provider's model and break on provider upgrades |
| Fail-open abstraction in front of the provider | FR-009/non-blocking requirement: a provider outage must not affect guests | Calling the SDK directly from features would leak provider types and turn outages into app errors |

## Dependencies & Risks

| ID | Risk | Mitigation / decision path |
| --- | --- | --- |
| R1 | **Session renewal surface (FR-015, SC-008).** The 7-day `expiresIn` and 1-day `updateAge` are Better Auth defaults (not configurable via Neon Console, CLI, or API) and remain an assumption until `expiresAt` is read from a real session. With no middleware, expiry only moves forward when a browser response refreshes the cookie; RSC reads cannot write cookies. | Verify at T019/T028 by reading `expiresAt` on a real session that the provider refreshes on session reads. The UI phase supplies the client-side session call on activity. Document that under Better Auth defaults an idle player is assumed to expire 7 days after the last refresh; do not claim server-side sliding renewal. The refresh behaviour is verified before the activity-driven session read is written, so renewal is observed rather than assumed. |
| R2 | Provider middleware is deny-by-default, so it cannot be mounted to obtain renewal without gating guests | Renewal comes from browser calls to `/api/auth/*` (R1); `proxy.ts` stays admin-only. Revisit only with a wrapper that preserves guest access, and only with a documented justification. |
| R3 | `@neon/auth` is ESM-only and pulls Better Auth; the repo builds with `next build --webpack` | Verification step; if bundling fails, add `serverExternalPackages: ["@neon/auth", "better-auth"]` in a separate, reviewed change |
| R4 | Node engine mismatch (`>=20.9.0` declared vs `>=20.19.0` required) | Raise `engines` and confirm CI's Node 22 |
| R5 | Email verification links require a custom SMTP provider; shared SMTP is dev-only and rate-limited | Enable "Verify email at signup" in `dev` (verification codes via shared SMTP) so Google/email account linking can be tested; production uses custom SMTP |
| R6 | Google's shared OAuth client is development-only; localhost/preview/production rules differ | Localhost is pre-approved (`Allow Localhost` must be OFF on production); never trust `https://*.vercel.app` (preview trusted domains and preview Auth deployments are deferred — previews must never branch from `production` and already work via guest fallback without env vars). Production enables Auth on `production` itself at launch (no `auth-production` branch) with its own Google credentials and custom SMTP; the final Google redirect URI (`{NEON_AUTH_BASE_URL}/callback/google`) is only known after Auth is enabled there |
| R7 | Provider persists `name`/`image` that the application does not control, while privacy copy still states no player account exists | Retaining them is permitted (FR-013/FR-017); document categories and uses; update `app/(marketing)/privacy/page.tsx` before launch |
| R8 | No auth test harness in `pnpm test` | Add the pure-Node contract suite; provider flows remain manual until an E2E harness exists |
| R9 | No `.env.local`; auth cannot run locally until configured | Expected; foundation code must work unconfigured (guest-only) |
| R10 | **Account deletion deferred (SC-007 future).** Provider `deleteUser` availability and cascade behaviour are unverified, and no application-owned player records exist today. | Account deletion and its SC-007 criterion are removed from current scope; the future feature must verify provider deletion and implement an application-owned routine before claiming completeness. No investigation now. |
| R11 | Shared records already delivered to another player's device cannot be recalled on future deletion | Preserved as an accepted limitation in `spec.md` Future Scope; there is no current implementation. |
| R12 | Sliding renewal spans the foundation and UI phases, so FR-015/SC-008 cannot be closed by this plan alone; account deletion (SC-007) is deferred entirely | State the phase boundary in quickstart and the readiness statement; do not mark SC-008 verified until the UI phase runs, and never claim SC-007 in this feature. |

## Verification Strategy

**Available and runnable now (no secrets):**

- `pnpm exec tsc --noEmit` — strict type gate.
- `pnpm lint` — ESLint.
- `pnpm test` — the six existing pure-Node suites plus the new `test:auth` suite must stay green.
- `pnpm build` — production build; inspect the route table: `/platform/*` and marketing routes must remain static (`○`), `/api/auth/[...path]` must be dynamic (`ƒ`), `/admin*` unchanged.
- The automated gate does not wait for the scheduled T019/T028 observations; it records them as **pending** with their start timestamps and does not claim SC-008 until they complete.

**Invariant checks (grep-based, repeatable):**

- `@neon/auth` appears in application source only under `lib/auth/**` and `app/api/auth/**` (exclude `package.json`, `pnpm-lock.yaml`, and `node_modules/` from the grep).
- `next/headers` is imported only in `features/admin/server/auth.ts` and `lib/auth/session.ts` (the provider SDK's internal use is not an application import).
- No `NEXT_PUBLIC_*` auth variable anywhere.
- No `auth.middleware` / provider symbol in `proxy.ts`.
- No `expiresIn` / `updateAge` / custom expiry arithmetic anywhere in the application code.

**After enablement (requires Neon Auth enabled on `dev` and env; explicitly out of scope now):**

1. Guest regression: every route renders and every game starts with no cookies present.
2. Email + password sign-up → verification (code or link) → sign-in.
3. Google sign-in on a verified address, then password sign-in with the same address → one identity (FR-014); unverified address → no link.
4. Session: survives browser restart within the assumed 7-day `expiresIn`; `expiresAt` moves forward after an activity-driven provider call passes the assumed 1-day `updateAge`; after 7 idle days the player returns as a guest with no blocked gameplay (FR-015/SC-008). Both defaults are an assumption until verified via `expiresAt` on a real session in T019/T028 (validated in the UI phase). These are **scheduled observations**, not part of every normal test run: record the sign-in timestamp, re-check after at least 24 hours for renewal, and re-check idle expiry after more than 7 days without a refresh.
5. Password recovery by email (FR-016). Account deletion is not verified here; it is future scope.
6. Provider outage simulation → guests unaffected, auth reads return `Guest` (FR-009).
7. Profile data: a Google account's `name`/`image` are present on the provider row, absent from `PlayerAuthState`, and the consent screen shows only profile + email scopes (FR-013, SC-009).
8. Account deletion is out of scope. No application-owned player data exists to delete, and no provider deletion capability is verified by this plan.

No automated E2E suite exists; these remain scripted/manual checks documented in `quickstart.md`.
