# Tasks: Optional Authentication Foundation

**Input**: Design documents from `/specs/001-optional-auth-foundation/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Included because `plan.md` §Verification Strategy and `quickstart.md` §1/§3 mandate a pure-Node contract suite, repeatable invariant checks, and observed validation of session refresh and guest non-regression. No speculative test suites. Long-duration session observations (1-day renewal, 7-day idle expiry) are **scheduled checks**, not part of every normal test run.

**Organization**: Phases follow the approved delivery groups, and tasks carry user-story labels for traceability.

**Phase status**: Phases 1–6 are planned work. **Account deletion and any first player-linked record feature are deferred to future scope** (see `spec.md` Future Scope). No deletion investigation, schema, task, ordering, or routine exists in this plan, and no player-record feature is invented here.

| Delivery group | Phases | Spec stories |
| --- | --- | --- |
| 1. Authentication foundation delivery | Phase 1 (Setup) + Phase 2 (Foundational) + Phase 3 (US1 validation) | US1 (P1), US3 (P3) core |
| 2. Authentication UI & browser-session integration | Phase 4 | US2 (P2) |
| Cross-cutting | Phase 5 (US3 review) + Phase 6 (Polish) | US3 (P3) |
| Deferred — not planned here | none | Account deletion and the first player-linked feature; see `spec.md` Future Scope |

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: `US1`, `US2`, `US3` — required only in user-story phases
- Tasks that change code or documentation name their exact file path; verification tasks name the artifact they record into. Every task names its owning agent (`opencode.json` agents)

## Path Conventions

Single Next.js App Router project at repository root: `app/`, `lib/`, `features/`, `scripts/`, `docs/`, `db/migrations/`. The UI phase adds `lib/auth/client.ts`, `components/auth/auth-session-observer.tsx`, `components/auth/google-sign-in-button.tsx`, and provisional `app/(platform)/platform/account/` routes. No account-deletion or player-record path is planned; `db/migrations/` gains no auth or player-record file.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Repository-level prerequisites. No auth code yet.

- [ ] T001 Raise `engines.node` from `>=20.9.0` to `>=20.19.0` in `package.json` (required by `@neon/auth@0.8.2`; CI already runs Node 22). Agent: api-engineer.
- [ ] T002 [P] Add `NEON_AUTH_BASE_URL` and `NEON_AUTH_COOKIE_SECRET` **names only** to `.env.example`, with comments stating: server-only, no `NEXT_PUBLIC_*`, secret >= 32 characters, and must be distinct from `AUTH_SECRET`. Do not add values. Agent: api-engineer.
- [ ] T003 [P] Capture baseline gates before any change: run `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, `pnpm build`; compare the build route table against `quickstart.md` §1 and report it in the task completion output. No repository edits in this task. Agent: orchestrator.

---

## Phase 2: Foundational — Authentication Foundation (Blocking)

**Purpose**: The provider boundary, the HTTP surface, the single internal abstraction, and the contract tests. Nothing else may proceed until this phase is green with auth **disabled**.

**⚠️ CRITICAL**: No user story work begins until this phase completes. No provider middleware, no UI, no migrations, and no account-deletion work.

- [ ] T004 [P] Create `lib/auth/types.ts` exporting `PlayerIdentity` (`id`, `email`) and `PlayerAuthState` (`guest | authenticated`) exactly per `contracts/player-auth-abstraction.md` §2. Zero imports; no `name`, `image`, `emailVerified`, tokens, or timestamps. Agent: api-engineer.
- [ ] T005 [P] Create `lib/auth/server.ts` with `import "server-only"` and `createNeonAuth` from `@neon/auth/next/server`: lazy `createNeonAuth({ baseUrl: process.env.NEON_AUTH_BASE_URL, cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET, sessionDataTtl: 300 } })`, an exported `isPlayerAuthConfigured()` (both vars present, secret >= 32 chars), and no exported provider types; export the configured `auth` value for the route handler and `lib/auth/session.ts`, its only consumers. Env is read only here (FR-007). Agent: api-engineer.
- [ ] T006 Create `lib/auth/session.ts` (`import "server-only"`) exporting `getPlayerAuthState(): Promise<PlayerAuthState>`: returns `guest` when unconfigured, when no provider session cookie is present (no network call), on expired/revoked sessions, and on any provider throw/timeout/malformed response (log with a bracketed tag). Must never throw, redirect, or write cookies. Depends on T004, T005. Agent: api-engineer.
- [ ] T007 Create `app/api/auth/[...path]/route.ts` re-exporting `auth.handler()` for `GET`, `POST`, `PUT`, `DELETE`, `PATCH` with `export const runtime = "nodejs"` and `export const dynamic = "force-dynamic"`. No gating logic, no content reads, no `Cache-Control` override. Depends on T005. Agent: api-engineer.
- [ ] T008 [P] Create `scripts/test-player-auth.ts` (pure Node + `tsx`, no network) covering **every** acceptance check in `contracts/player-auth-abstraction.md` §8 using an injected fake provider. The contract is the single source of truth for the check list; do not restate it here. Depends on T004–T006. Agent: api-engineer.
- [ ] T009 Add `test:auth` (`node --import tsx scripts/test-player-auth.ts`) to `package.json` scripts and chain it into `test` after `test:registry`. Depends on T008. Agent: api-engineer.
- [ ] T010 Run the invariant audit from `quickstart.md` §1 and record results: `@neon/auth` imported only under `lib/auth/**` and `app/api/auth/**`; `next/headers` only in `features/admin/server/auth.ts` and `lib/auth/session.ts`; no `NEXT_PUBLIC_*` auth variable; `proxy.ts` free of provider symbols; no `expiresIn`/`updateAge`/expiry arithmetic in app code; no auth tables in `db/migrations/`. Fix violations in the owning file (FR-007). Depends on T004–T007. Agent: code-reviewer.
- [ ] T011 Create `docs/player-auth.md` with sections: Boundary, Contract, Session, Verification log, Measurement, Future scope. Document the module boundary (`lib/auth/**` + `app/api/auth/**` only), the two-state contract, the Better Auth default session policy (assumed 7-day `expiresIn` / 1-day `updateAge`, not configurable via Neon Console, CLI, or API; assumption until verified via `expiresAt` in T019/T028) with the renewal-surface caveat, the fact that the UI phase uses the SDK client from `@neon/auth/next` directly and mounts a null session observer rather than a React provider, and the data-category table from `data-model.md` §7 (FR-017). Add an explicit statement that account deletion is future scope with the two-owner intent preserved (see `spec.md` Future Scope); do not describe deletion as implemented. Depends on T004–T010. Agent: documentation-manager.

**Checkpoint**: With `NEON_AUTH_*` unset, `pnpm test` includes the new suite and is green; `pnpm build` shows `/api/auth/[...path]` dynamic and all platform/marketing routes still static. Foundation is additive and safe.

---

## Phase 3: User Story 1 — Guests play without an account (Priority: P1) 🎯 MVP

**Goal**: Prove the foundation changed nothing for guests: every existing game, content route, and the local roster still work with zero authentication prompts.

**Independent Test**: Open the app in a clean browser profile with no `NEON_AUTH_*` env and no cookies; every route in `quickstart.md` §2 renders and every game starts.

- [ ] T012 [US1] Run the guest regression walkthrough in `specs/001-optional-auth-foundation/quickstart.md` §2 across marketing, all `/platform/*` routes, all four games, players, settings, feedback, `/admin`, and `/login`. Record pass/fail per route (SC-001, SC-002). Depends on Phase 2 checkpoint. Agent: orchestrator.
- [ ] T013 [US1] Assert the build route table from T003/T010 output against `specs/001-optional-auth-foundation/quickstart.md` §1: `/platform/*` and marketing routes remain static (`○`), `/api/auth/[...path]` is dynamic (`ƒ`), `/admin*` and `/login` keep their previous classification (SC-001). Depends on T007, T012. Agent: code-reviewer.
- [ ] T014 [US1] Confirm `proxy.ts`, `features/admin/server/*`, and the three layouts (`app/layout.tsx`, `app/(marketing)/layout.tsx`, `app/(platform)/platform/layout.tsx`) are unmodified in the Foundation Phase diff, and that no application page, game, store, or feature imports `lib/auth/**`; `app/api/auth/**` is the sole permitted route-level exception (FR-008). Depends on T010. Agent: code-reviewer.

**Checkpoint**: MVP — the authentication capability exists, is isolated, and guests are provably unaffected (SC-001–SC-003).

---

## Phase 4: User Story 2 — Voluntary sign-in, UI & browser-session integration (Priority: P2)

**Goal**: A player can optionally create an account or sign in and is recognized as signed in, with provider-managed session persistence and renewal. Nothing is gated; cancelling changes nothing.

**Independent Test**: From an optional entry point, complete sign-up, verification, and sign-in; then play a full game as a signed-in player and as a guest, and confirm identical behaviour. Renewal is validated here, not in Phase 2.

**⚠️ Gates**: Requires (a) explicit approval to enable Neon Auth on `dev` and (b) the Impeccable design phase before the visual tasks T021-T025 and their dependent validations T027, T030, and T033. All account route paths below are **provisional** until that design phase confirms the route structure.

- [ ] T015 [US2] Enable Managed Better Auth on the existing `dev` branch: copy `NEON_AUTH_BASE_URL` from Neon Console for `dev` (never construct it), confirm `Allow Localhost` is pre-approved for local dev (must be OFF on production), never add `https://*.vercel.app` (preview trusted domains are deferred), keep Google OAuth on Neon's shared dev client (note: custom Google credentials use Neon's `{NEON_AUTH_BASE_URL}/callback/google` endpoint obtained after Auth is enabled, never constructed beforehand), and enable "Verify email at signup" in `dev` (verification codes via shared SMTP) so Google/email account linking and password reset can be tested. Note that enabling Auth on `dev` adds the `neon_auth` schema/data inside `dev` (test users must be cleaned before forking important branches from `dev`), production enables Auth on `production` itself at launch (no `auth-production` branch, own Google credentials, custom SMTP, `Allow Localhost` OFF), and preview Auth deployments are deferred (never branch from `production`; guest fallback covers previews without env vars). Record the enabled settings in `docs/player-auth.md` (FR-011). **Requires explicit user approval.** Depends on T011. Agent: orchestrator (operator step).
- [x] T016 [US2] Populate `NEON_AUTH_BASE_URL` (copied from Neon Console for `dev`) and `NEON_AUTH_COOKIE_SECRET` (>= 32 chars, different secret per environment, distinct from `AUTH_SECRET`; on Windows generate with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`) in an untracked `.env.local`; confirm `.gitignore` still ignores `.env*` except `.env.example`. Local verification on 2026-12-15: both variables are present, the cookie secret is 44 characters, `AUTH_SECRET` is absent locally, and `.env.local` is ignored by the `.env*` rule. Agent: api-engineer.
- [ ] T017 [US2] Create `lib/auth/client.ts` (`"use client"`) using `createAuthClient()` from `@neon/auth/next` (it takes no options and needs no React provider); export the client and a narrow `usePlayerSession()` hook that maps the provider session to `{ status: "guest" }` or `{ status: "authenticated", identity: { id, email } }`. No component imports `@neon/auth` directly; no UI. Depends on T015, T016. Agent: api-engineer.
- [ ] T018 [US2] Create `components/auth/auth-session-observer.tsx` (`"use client"`, renders `null`, no UI, no provider or context) that calls `usePlayerSession()` once, and mount it inside `app/(platform)/platform/layout.tsx`. It must not redirect, gate, render a loading wall, call `cookies()`, `headers()`, or `connection()`, or await a session; platform and marketing routes must keep their static classification. Depends on T017. Agent: frontend-engineer.
- [ ] T019 [US2] **Scheduled verification** of provider session-refresh behaviour, done **before** it is relied on: the 7-day `expiresIn` and 1-day `updateAge` are Better Auth defaults (not configurable via Neon Console, CLI, or API) and remain an assumption until verified on a real session. With a verified test account on `dev`, sign in through the provider's own HTTP surface using a cookie jar (`POST /api/auth/sign-in/email`, JSON `{ email, password }`) and record the sign-in timestamp and initial `expiresAt` in `docs/player-auth.md` §Verification log. Before the assumed 1-day `updateAge`, `GET /api/auth/get-session` must leave `expiresAt` unchanged; after the interval, the same call must move `expiresAt` forward and return a refreshed cookie with an updated `Max-Age`. Record the observed values in the same section. This is an elapsed-time check, not a same-session one: schedule it and do not block a normal verification pass on it. If renewal is not observed, record the limitation and stop; do not add timers or expiry logic (FR-015). T020 may not start until this check passes. Depends on T015, T016. Agent: explorer.
- [ ] T020 [US2] Extend `usePlayerSession()` in `lib/auth/client.ts` so the browser calls `GET /api/auth/get-session` on `visibilitychange` and window focus while a session may exist, throttled to at most one call per hour. No duplicate initial read beyond T018's mount read, no timers, no expiry arithmetic, no cookie rewriting, and no gate or render delay (FR-015). This is the renewal surface. Depends on T017, T019. Agent: frontend-engineer.
- [ ] T021 [US2] Implement the optional entry point and sign-in/sign-up routes in `app/(platform)/platform/account/page.tsx` and `app/(platform)/platform/account/sign-in/page.tsx` (paths provisional until the design phase) using existing primitives and the design spec; copy states the voluntary "account ready for later" motivation (FR-012). Record the entry-point copy and a dismissed/cancelled run in `specs/001-optional-auth-foundation/quickstart.md` §3. No gating, dismissible, never blocking gameplay (FR-003). Depends on T017, design phase. Agent: frontend-engineer.
- [ ] T022 [P] [US2] Implement email verification handling in the provisional `app/(platform)/platform/account/verify-email/page.tsx` for password sign-ups, using the provider's `/api/auth/verify-email` endpoint (code or link per the branch setting) through the handler/client (FR-016). Depends on T021. Agent: frontend-engineer.
- [ ] T023 [P] [US2] Implement password-reset request and reset completion pages in the provisional `app/(platform)/platform/account/reset-password/page.tsx` using the provider's `/api/auth/request-password-reset` and `/api/auth/reset-password` flows (FR-016). Depends on T021. Agent: frontend-engineer.
- [ ] T024 [P] [US2] Implement Google sign-in initiation and callback handling in `components/auth/google-sign-in-button.tsx` through `authClient.signIn.social({ provider: "google", callbackURL })` and the provider handler (FR-011). Depends on T021. Agent: frontend-engineer.
- [ ] T025 [US2] Show signed-in state and a non-blocking sign-out control in `components/layout/Header.tsx` (design spec required) using `usePlayerSession()` and `authClient.signOut()`. Verify mid-game sign-out continues as guest without interrupting gameplay, that an account holder who plays as a guest stays in guest mode until an explicit sign-in, and that switching a device between guest and signed-in states leaves gameplay and the local roster intact (edge cases in `spec.md`). Depends on T018, design phase. Agent: frontend-engineer.
- [ ] T026 [US2] Verify and document in `docs/player-auth.md` §Contract that `createAuthClient()` from `@neon/auth/next` accepts no verification option, so email verification is enforced only by the branch's "Verify email at signup" flag (T015); do not add a duplicate client-side toggle or a non-existent option. Depends on T015, T017. Agent: api-engineer.
- [ ] T027 [US2] Validate FR-013/FR-014/SC-009: Google sign-in on a verified email then password sign-in resolves to one `id`; an unverified email never links; `PlayerAuthState` still exposes only `id` + `email`; the consent screen lists only profile + email scopes; a Google account with no profile image is tolerated without an error (edge case in `spec.md`). Record evidence in `specs/001-optional-auth-foundation/quickstart.md` §3. Depends on T022, T024. Agent: code-reviewer.
- [ ] T028 [US2] **Scheduled verification** of SC-008 using the same cookie-jar procedure as T019 (verifying the assumed Better Auth defaults: 7-day `expiresIn` and 1-day `updateAge`, not configurable via Neon Console, CLI, or API). (a) Sign in via `POST /api/auth/sign-in/email` (JSON `{ email, password }`), save the cookie jar, and record the sign-in timestamp and initial `expiresAt`; (b) within 7 days, replay `GET /api/auth/get-session` from the saved jar and confirm `200` with the same `user.id` (session survives a browser restart); (c) after more than the assumed 1-day `updateAge`, replay the same call and confirm `expiresAt` and the returned cookie `Max-Age` move forward; (d) after more than the `expiresAt` lifetime (assumed 7 idle days) with no call, confirm the same request returns `null`/no session and the app renders and plays as a guest. Record the sign-in timestamp plus each observed `expiresAt`/`Max-Age` in `docs/player-auth.md` §Verification log. Elapsed-time checks are scheduled, not part of every normal test run. Depends on T019, T020. Agent: code-reviewer.
- [ ] T029 [US2] Validate FR-009: point `NEON_AUTH_BASE_URL` at an unreachable host and confirm pages, games, and the roster are unaffected while auth reads return `guest` and sign-in fails gracefully; record the result in `specs/001-optional-auth-foundation/quickstart.md` §3. Depends on T020. Agent: code-reviewer.
- [ ] T030 [US2] Validate sign-in cancellation/dismissal (FR-009 and the cancellation edge case in `spec.md`): start optional sign-in, then cancel or dismiss at each step (entry point, provider screen, failed credentials) and confirm the player returns to the same screen with gameplay and roster untouched, no error wall, and no partial signed-in state. Record evidence in `specs/001-optional-auth-foundation/quickstart.md` §3. Depends on T021, T024. Agent: code-reviewer.
- [ ] T031 [P] [US2] Update `app/(marketing)/privacy/page.tsx` copy: player accounts and provider cookies now exist, profile data categories match `data-model.md` §7, and no "not a player account" claim remains. Launch-readiness wording only; no new legal commitments (FR-017). Depends on T015. Agent: documentation-manager.
- [ ] T032 [US2] Record in `docs/player-auth.md` §Measurement that SC-006 (share of players who start and complete optional sign-in) is **deferred to launch readiness** and is not measured in this feature, with the rationale that no consent-aware analytics model exists and adding tracking would be an unreviewed privacy decision. Documentation of the deferral only; the measurement decision belongs to launch readiness. Depends on T011. Agent: orchestrator.
- [ ] T033 [US2] **Post-UI two-mode regression**: after the observer, optional entry point, and sign-out control are mounted (T018, T021, T025), re-run the full `quickstart.md` §2 walkthrough as a guest, then sign in and replay every game and a content route. Confirm identical gameplay, roster persistence, content availability, and no redirect or loading wall in both modes (FR-001–FR-004, SC-001–SC-003). Record pass/fail per route and mode in `docs/player-auth.md` §Verification log. Depends on T018, T021, T025. Agent: orchestrator.

**Checkpoint**: US1 and US2 both work independently; guest behaviour is re-proven unchanged after the UI mounts (T033); renewal and persistence are observed (T019, T028), not assumed.

---

## Phase 5: User Story 3 — Foundation for a future Feature Access System (Priority: P3)

**Goal**: Prove the abstraction is provider-independent and carries no policy, so access rules can be added later without redesign.

**Independent Test**: An architecture review confirms features import only `lib/auth/types`/`lib/auth/session`, no feature imports `lib/auth/server.ts`, and no access/role rule lives inside `lib/auth`.

- [ ] T034 [US3] Perform the boundary review: grep every `lib/auth` import; confirm no application page, game, store, or feature imports `lib/auth/server.ts` or `@neon/auth` (`app/api/auth/**` is the sole permitted route-level exception); confirm no role/entitlement/redirect logic exists in `lib/auth`. Record the result in `docs/player-auth.md` (FR-005, FR-006, FR-010, SC-005). Depends on T010, T018. Agent: code-reviewer.
- [ ] T035 [US3] Document the extension point in `docs/player-auth.md`: a future `AccessDecision` lives outside `lib/auth`, consumes `PlayerAuthState`, and individual features must not hard-code access rules. Documentation only — no policy code (FR-010). Depends on T034. Agent: documentation-manager.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Documentation alignment, full verification, and authorization-gated Git work.

- [ ] T036 Update `docs/ai-instructions/architecture.md` with the new `lib/auth/` module, the provider/handler boundary, guest-first invariants, and the fact that no auth middleware is mounted (FR-005, FR-006; FR-017 data-category section only). Depends on Phase 2 and Phase 4 completion. Agent: documentation-manager.
- [ ] T037 Update `README.md`/`AGENTS.md` only where they state authentication status or the route list; do not duplicate `docs/player-auth.md`. Depends on T036. Agent: documentation-manager.
- [ ] T038 Run the automated gate: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test` (all suites including `test:auth`), `pnpm build`; confirm the route table still matches `quickstart.md` §1. Record the scheduled T019/T028 session observations as **pending** with their start timestamps when they have not elapsed; do not claim SC-008 until they complete. Depends on all implemented phases (Phases 1–5); deferred future scope (account deletion, player records) is excluded. Agent: orchestrator.
- [ ] T039 Run the secret audit: `.env.example` contains names only; no connection string, API key, cookie secret, or `NEXT_PUBLIC_*` auth value anywhere in tracked files; `.env.local` remains untracked. Depends on T002, T016. Agent: code-reviewer.
- [ ] T040 Independent code review of the full `git diff` (isolation, fail-open behaviour, guest preservation, admin-auth untouched, no custom session logic). Depends on T038. Agent: code-reviewer.
- [ ] T041 Coordinate branch/commit/push for the foundation work described in `specs/001-optional-auth-foundation/plan.md` with github-manager **only after explicit user approval**; do not touch the existing stash or unrelated tracked `node_modules` files. Depends on T040. Agent: github-manager.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: starts immediately.
- **Phase 2 (Foundation)**: depends on Phase 1; **blocks** Phases 3–6.
- **Phase 3 (US1)**: depends on Phase 2; no auth env required.
- **Phase 4 (US2 UI/session)**: depends on Phase 2 + T015 enablement approval; Impeccable design is required only before the visual tasks T021-T025 and their dependent validations T027, T030, and T033.
- **Phase 5 (US3)**: review depends on Phase 2 and T018.
- **Phase 6 (Polish)**: depends on every implemented phase (Phases 1–5); deferred future scope is excluded.

Account deletion and any first player-linked feature are **not** phases of this plan. They are future scope in `spec.md` and carry no task, ordering, or dependency here.

### Critical path

`T001 → T005 → T006 → T008 → T009 → T011 → T015 → T016 → T017 → T018 → T025 → T033 → T036 → T037 → T038 → T040`
T007/T010 feed T011 in parallel with T009. T021 → T024 → T030, T022/T023, T027, T029, T031, and T034 → T035 are parallel branches. T019 → T020 → T028 is the scheduled-observation branch (T019 gates T020, which gates T028); it does not gate T034, and T038 records T028 as pending until it elapses. T032 is documentation-only and parallel.

T041 is authorization-gated and not part of the build critical path.

### Task-level dependencies (highlights)

- T006 ← T004, T005
- T007 ← T005
- T008 ← T004, T005, T006
- T009 ← T008
- T010 ← T004–T007
- T011 ← T004–T010
- T012 ← Phase 2 checkpoint
- T013 ← T007, T012
- T014 ← T010
- T015 ← T011
- T016 ← T015
- T017 ← T015, T016
- T018 ← T017
- T019 ← T015, T016
- T020 ← T017, T019
- T021 ← T017
- T022 ← T021
- T023 ← T021
- T024 ← T021
- T025 ← T018
- T026 ← T015, T017
- T027 ← T022, T024
- T028 ← T019, T020
- T029 ← T020
- T030 ← T021, T024
- T031 ← T015
- T032 ← T011
- T033 ← T018, T021, T025
- T034 ← T010, T018
- T035 ← T034
- T036 ← Phase 2 + Phase 4
- T037 ← T036
- T038 ← Phases 1–5
- T039 ← T002, T016
- T040 ← T038
- T041 ← T040

### Parallel Opportunities

- Phase 1: T002 and T003 run in parallel with T001 (different files).
- Phase 2: T004 and T005 are independent files; T008 can start once T006 lands.
- Phase 3: T013 and T014 are independent checks after T010.
- Phase 4: T022, T023, and T024 are independent flows after T021; T031 is independent of the UI tasks; T033 follows T018/T021/T025.
- Phase 6: T036, T037, and T038 run in sequence; T039 is independent of T038.

### Blocked / deferred work

| Item | Blocker | Why it cannot be completed now |
| --- | --- | --- |
| T015 | External Neon Console state | The local base URL does not prove Managed Better Auth or the required `dev` branch settings were enabled; those settings were not changed or verified in this cleanup. |
| T017-T020, T026, T028-T029, T031 | T015 enablement state | T015 remains unverified; T016 local environment configuration is present. |
| T021-T025, T027, T030, T033 | Enablement approval and the Impeccable design phase | Visual Authentication UI and its dependent validations cannot be designed, implemented, or validated until the mandatory design phase completes |
| T032 | Launch-readiness measurement decision | SC-006 is deferred to launch readiness; no consent-aware analytics system exists, and adding tracking would be an unreviewed privacy decision |
| T041 | Deferred | Git operations were explicitly excluded from this cleanup. |
| Account deletion (future scope) | Verified provider deletion strategy and an approved future feature | Deferred entirely; no investigation or implementation is authorized in this plan |
| First player-linked record feature (future scope) | An approved feature specification and data model | No such feature exists and none may be invented here |

---

## Parallel Example: Phase 2 Foundation

```text
Task: "T004 Create lib/auth/types.ts"
Task: "T005 Create lib/auth/server.ts"
```

```text
Task: "T022 Email verification flow"
Task: "T023 Password reset flow"
Task: "T024 Google sign-in and callback"
```

---

## Implementation Strategy

### MVP first (Phase 1 → 2 → 3)

Ship the foundation with auth disabled, prove guest parity, and stop. This closes US1 and the core of US3 without enabling the provider, touching Neon, or writing UI.

### Incremental delivery

1. Phase 1–2 (T001–T011) → provider boundary and contract merged, auth disabled, contract tests green.
2. Phase 3 (T012–T014) → guest regression proven (MVP).
3. Phase 4 (T015–T033) → optional sign-in enabled after approval (design required only before T021–T025); renewal observed before it is relied on; guest regression re-proven.
4. Phase 5–6 (T034–T041) → access-readiness review, documentation, full gate, authorization-gated Git work.

### Non-negotiables carried into every phase

- No provider middleware, no global auth gate, no feature gating.
- `@neon/auth` imports only under `lib/auth/**` and `app/api/auth/**`.
- `proxy.ts`, `features/admin/server/*`, and `AUTH_SECRET` untouched.
- No custom timers, expiry arithmetic, or cookie rewriting.
- Account deletion is future scope: no investigation, schema, routine, task, or UI for it exists here.
- No player-linked record feature or schema is introduced by these tasks.

---

## Notes

- [P] = different files, no dependency on an incomplete task.
- Story labels map tasks to `spec.md` stories for traceability.
- Tests are included only where `plan.md`/`quickstart.md` mandate them (contract checks, observed session refresh, guest regression); no speculative test suites.
- Long-duration session checks (T019, T028) are scheduled observations with recorded timestamps, not part of every normal test run.
- Visual design is excluded; Phase 4 UI tasks are functional wiring against a design spec produced separately, and route paths stay provisional until then.
- Account deletion and the first player-linked feature belong to `spec.md` Future Scope, not to this task list. No placeholder task or invented schema exists for them.
- SC-004 is a post-launch outcome metric (see `spec.md`), so it intentionally has no buildable task; SC-006 is deferred and owned by T032; SC-007 is a future-scope criterion and is not claimed by this plan.
- Do not modify unrelated tracked `node_modules` files or the existing stash.
