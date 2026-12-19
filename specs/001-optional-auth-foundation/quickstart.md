# Quickstart: Validating the Optional Authentication Foundation

**Feature**: `001-optional-auth-foundation`
**Use this file to**: prove the foundation works end-to-end and prove guests were never affected.

This is a validation guide, not an implementation guide. It contains no migration, no source bodies, and no secrets. Behavioural details live in [contracts/](./contracts/) and [data-model.md](./data-model.md); requirements live in [spec.md](./spec.md).

---

## 0. Current state (this planning phase)

Nothing is implemented or enabled yet. This document states the commands and scenarios the later phases must run, so it doubles as the acceptance checklist.

**Prerequisites**

- Node.js `>= 20.19.0` (required by `@neon/auth`; CI uses Node 22)
- pnpm (repo is a pnpm workspace)
- `pnpm install` completed
- `.env.local` is **absent** in this phase. Auth runs "disabled" by definition.

**Phase map** — the current phases and one deferred area:

| Phase | Scope | Closes |
| --- | --- | --- |
| Foundation (Phases 1–3) | Provider module, handler, abstraction, contract tests, and guest-regression walkthrough | Guest non-regression, isolation (SC-001–SC-003) |
| UI / account management (Phase 4) | Sign-in entry points, client session read, verification and recovery screens | FR-014, FR-015/SC-008, FR-016 (verification and recovery) |
| Polish (Phases 5–6) | Access-readiness review, documentation alignment, full gate | SC-005, documentation and verification completeness |
| Deferred (not planned here) | Account deletion and any first player-linked record feature | None; see `spec.md` Future Scope |

---

## 1. Phase A — Validate with auth **disabled** (no secrets required)

This is the gate every implementation step must pass. It proves the feature is additive.

```bash
pnpm exec tsc --noEmit     # strict types
pnpm lint                  # ESLint
pnpm test                  # six existing pure-Node suites + the new test:auth suite
pnpm build                 # production build (webpack)
```

**Expected**

- All four succeed.
- Every existing suite still passes; the new `test:auth` suite is additive.
- In the `pnpm build` route table:
  - `/platform/*` and the marketing routes stay **static** (`○`).
  - `/api/auth/[...path]` appears as **dynamic** (`ƒ`).
  - `/admin*` and `/login` keep their current dynamic/static classification.

**Invariant greps** (all must hold)

| Check | Expected |
| --- | --- |
| `@neon/auth` imports | application source only under `lib/auth/**` and `app/api/auth/**` (exclude `package.json`, `pnpm-lock.yaml`, `node_modules/`) |
| `next/headers` imports (app source) | only `features/admin/server/auth.ts` and `lib/auth/session.ts`; the provider SDK's internal use is not an app import |
| `NEXT_PUBLIC_` + auth | no matches |
| `auth.middleware` / provider symbols in `proxy.ts` | no matches |
| `expiresIn` / `updateAge` / expiry arithmetic in app code | no matches |
| `db/migrations/*` auth tables | no new files, no user/session tables |
| `package.json` engines | `>=20.19.0` after the planned bump |

**Contract tests** (planned `scripts/test-player-auth.ts`, run with `tsx`)

- C1 config absent → `guest`, no provider call
- C2 no session cookie → `guest`, no network call
- C3 provider error → `guest`, never rejects
- C4 valid session → only `id` + `email` (no `name`, `image`, `emailVerified`)
- C5 types module has no imports
- C6 import isolation grep
- C7 no session-expiry arithmetic

See [contracts/player-auth-abstraction.md](./contracts/player-auth-abstraction.md) §8.

---

## 2. Phase B — Guest regression (no auth configured)

With no `NEON_AUTH_*` variables set, walk the app:

1. `/`, `/platform`, `/platform/topics`, `/platform/challenges`, `/platform/sheikh`, `/platform/zad`
2. `/platform/games`, `/platform/games/{casino,bomb,ekni3ni,amir-el-zalam}`
3. `/platform/players`, `/platform/settings`, `/platform/feedback`
4. `/admin` (still redirects to `/login`) and `/login`

**Expected**: every page renders, every game starts, the party roster persists, content sync behaves as before, and no request is redirected or blocked by auth. This is SC-001/SC-002.

---

## 3. Phase C — Validate with auth **enabled** (separate approval, requires Neon Auth on `dev`)

Only after Neon Auth is enabled on `dev` and secrets are configured outside the repository.

**Setup (operator, not committed)**

1. Enable Managed Better Auth on the existing `dev` branch.
   - **Important database note**: enabling Auth on `dev` creates the provider-managed `neon_auth` schema and stores auth data inside the `dev` database. Clean any test users/records before forking important branches from `dev` (Neon clones `neon_auth` on branch creation).
2. Copy `NEON_AUTH_BASE_URL` from the Neon Console (**Settings → Better Auth**) for the `dev` branch. **Never construct it by hand.**
3. Trusted domains & localhost:
   - Localhost is pre-approved by default (`Allow Localhost` ON for local dev). **`Allow Localhost` must be turned OFF on production.**
   - **Never trust `https://*.vercel.app`** (Neon rejects shared-host wildcards). Preview trusted domains are **deferred**.
4. Google OAuth:
   - Local development uses Neon's shared Google credentials.
   - When configuring custom Google OAuth credentials (for production at launch), the authorized redirect URI is Neon's endpoint (`{NEON_AUTH_BASE_URL}/callback/google`, using the branch URL from Neon Console after Auth is enabled — never an app route and never constructed beforehand).
5. Email verification & SMTP:
   - Enable **"Verify email at signup"** in `dev` (verification **codes** via Neon's shared SMTP) so Google/email account linking (FR-014) and password reset (FR-016) can be tested. (Verification links and production workloads require a custom SMTP provider.)
6. Preview & Production rules (for reference; not executed in dev):
   - **Preview deployments**: deferred. Previews must **never** branch from `production`. Guest fallback already covers previews without `NEON_AUTH_*` env vars.
   - **Production (at launch)**: Auth is enabled on the `production` branch itself (no `auth-production` branch), using its own Google OAuth credentials, a custom SMTP provider, and `Allow Localhost` set to **OFF**. The final Google redirect URI is only known after Auth is enabled on `production`.
7. Account deletion is **not** configured, enabled, or verified in this feature (future scope). Do not investigate or test user deletion here.
8. Merge `NEON_AUTH_BASE_URL` (copied from Neon Console for `dev`) and `NEON_AUTH_COOKIE_SECRET` into `.env.local`:
   - `NEON_AUTH_COOKIE_SECRET` must be `>= 32` characters, use a **different secret per environment**, and be **distinct from `AUTH_SECRET`**.
   - On Windows, generate it with:
     ```powershell
     node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
     ```
9. **Verify and record the effective session timing**: the 7-day `expiresIn` and 1-day `updateAge` are Better Auth defaults (not configurable through the Neon Console, CLI, or API) and remain an **assumption** until verified by reading `expiresAt` from a real session. Confirm a session read past the interval moves `expiresAt` forward and returns a refreshed cookie, and record the observed `expiresAt` and `Max-Age` in `docs/player-auth.md` §Verification log (T019/T028). Do not assume renewal without observing it.

**Post-enablement verification steps**

Run these checks in order after Phase C setup is complete (UI tasks landed in Phase 4):

1. **Email + password sign-up & verification**: sign up with a fresh email, receive the verification code via shared SMTP, verify the account, and confirm `emailVerified` becomes `true`.
2. **Email + password login**: sign out and sign back in with the verified email and password; confirm `getPlayerAuthState()` / `usePlayerSession()` reports `authenticated` with `{ id, email }` only.
3. **Google login**: sign in with Google (using Neon's shared dev client); confirm consent screen requests only standard profile/email scopes and resolves to an `authenticated` session.
4. **Account linking**: sign in with Google using the same verified email as step 1 and confirm it resolves to the same user `id` (FR-014); test an unverified password email + Google and confirm they do **not** link automatically.
5. **Session renewal via `/api/auth/*`**: perform the T019/T028 cookie-jar and browser checks (`GET /api/auth/get-session` after the 1-day update interval) and confirm `expiresAt` moves forward and a refreshed `Set-Cookie` is returned.
6. **Guest fallback when Auth is down or env vars are missing**: point `NEON_AUTH_BASE_URL` at an unreachable host (FR-009) and also test with `NEON_AUTH_*` unset; confirm every game, content route, and the local roster still work as Guest with zero errors or redirects.

**Scenarios** (map to the spec's acceptance criteria and edge cases)

| Scenario | Steps | Expected |
| --- | --- | --- |
| Email + password sign-up | Sign up with a fresh address | Account created; sign-up not completed until verification succeeds |
| Verification | Complete the code/link | Identity usable; `emailVerified` true |
| Session persistence | Sign in, close the browser, reopen within the assumed 7-day `expiresIn` | Still signed in (FR-015; verified against `expiresAt` in T028) |
| Sliding renewal | Stay active so the client reads the session after the assumed 1-day `updateAge` | `expiresAt` and cookie lifetime move forward with no repeated sign-in prompt (SC-008; assumption until verified in T019/T028) — **UI phase** |
| Idle expiry | Do not use the app past the `expiresAt` lifetime (assumed 7 days) | Session invalid; app renders as guest; no gameplay blocked (verified in T028) |
| Google sign-in then password | Google sign-in on a verified address, then password sign-in with the same address | One identity, same `id` (FR-014) |
| Unverified address | Password sign-up with an unverified address, then Google with the same address | No automatic link (FR-014) |
| Profile data | Sign in with Google, inspect the provider user row in the Neon Console | `name`/`image` present provider-side; absent from `PlayerAuthState`; no extra scopes on the consent screen (FR-013, SC-009) |
| Password recovery | Request reset for a password account | Email-based recovery completes (FR-016) |
| Provider outage | Point `NEON_AUTH_BASE_URL` at an unreachable host | Pages and games unaffected; auth reads return `guest` (FR-009) |
| Admin isolation | Sign in to `/admin` while a player session exists (and vice versa) | Both work independently; no cookie crossover (FR-008) |

Long-duration checks (sliding renewal and idle expiry) are **scheduled observations**, not part of every normal test run: record the sign-in timestamp and observed values in `docs/player-auth.md` §Verification log (T019/T028), re-check after at least 24 hours for renewal, and re-check idle expiry after more than 7 days without a refresh. Account deletion is not in this table; it is future scope.

**Expected session/cookie observations**

- Player cookies use the `__Secure-neon-auth.*` family; admin uses `qa3da_admin_session`. None appear in `localStorage`.
- No player cookie exists when the provider is disabled.
- Account deletion is not exercised in this phase; no deleted-account cookie behaviour is verified here.

---

## 4. Failure triage

| Symptom | Likely cause |
| --- | --- |
| Cookie never set locally | `__Secure-` prefix requires HTTPS; verify the provider's localhost policy ("Allow Localhost") |
| Build fails resolving `better-auth` | ESM/webpack boundary — evaluate `serverExternalPackages` as a separate reviewed change (plan risk R3) |
| Type errors on `process.env` in client code | Auth env read outside `lib/auth/server.ts` |
| Platform routes turn dynamic | A layout or shared component started calling `cookies()`; move the read to a leaf |
| Guests redirected to a login URL | Provider middleware was mounted — remove it; `proxy.ts` must stay admin-only |
| Player signed out after exactly 7 idle days | Expected without middleware: no browser call refreshed the cookie. Confirm the client session read (UI phase) or accept idle expiry |
| Renewal never observed even with activity | Provider session read did not refresh; capture evidence and escalate before claiming SC-008 |

---

## 5. What "done" means for this phase

- Phase A and B pass with auth disabled.
- The seven contract checks are automated.
- No UI, no migrations, no provider enablement, and no admin-auth changes are present in the diff.
- FR-015/SC-008 remain open until the UI phase runs. Account deletion and the future SC-007 are out of current scope and are never claimed by this or any current phase.
- The guest regression in section 2 is re-run after the auth UI and the client-only null session observer are mounted, to prove guest access did not regress in the UI phase (T033).
