# Phase 0 Research: Optional Authentication Foundation

**Feature**: `001-optional-auth-foundation`
**Date**: 2026-12-13
**Scope**: design research only. No provider was enabled, no dependency was changed, no code was written.

All findings are from the repository, the installed packages, or the providers' published documentation. Paths are relative to the repository root unless noted.

---

## R1 — Provider integration shape: `createNeonAuth` + handler, no protective middleware

**Decision**: Instantiate the provider with `createNeonAuth()` in a server-only module and mount only `app/api/auth/[...path]/route.ts` via `auth.handler()`. Do **not** mount `auth.middleware()` in `proxy.ts`.

**Rationale**
- `@neon/auth@0.8.2` exposes `createNeonAuth`, `auth.handler()` and `auth.middleware()` (`node_modules/@neon/auth/dist/next/server/index.d.ts:188-196`).
- The provider's own guide states its middleware lets signed-out users reach `/api/auth` and auth views, and **"Everything else requires a session"** (`node_modules/@neon/auth/NEXT-JS.md:106`). Mounting it with the documented matcher would redirect every guest away from every game — a direct violation of FR-001/FR-002 and SC-001.
- `publicRoutes` only accepts exact paths and their slash-delimited subpaths; there is no documented wildcard that would make the whole application public (`NEXT-JS.md:108`). Enumerating every route would be brittle and would silently gate any new route.
- The repo already has exactly one proxy file with a named `proxy` export and an admin-only matcher (`proxy.ts:19,43-45`). Next 16 supports a single proxy, so merging two unrelated guards into one deny-by-default chain adds risk for no benefit.

**Alternatives considered**
- *Use `auth.middleware` with all routes listed as public* — rejected: brittle, and any missed route becomes a login redirect.
- *Wrap the middleware and swallow its redirect into `NextResponse.next()`* — rejected for this phase: relies on undocumented response internals and would still need a renewal audit. Revisit only if R2 cannot be satisfied another way.
- *No handler at all* — rejected: server actions and future clients need the provider HTTP surface for sign-in, verification, OAuth callbacks, session refresh, and (in a future deletion feature) user deletion.

---

## R2 — Session policy: Better Auth defaults (assumed 7-day `expiresIn`, 1-day `updateAge`) and the renewal surface

**Decision**: Adopt the provider's managed session behavior without configuring or reimplementing it, and treat the 7-day `expiresIn` and 1-day `updateAge` as **Better Auth defaults** (not configurable through the Neon Console, CLI, or API) that remain an **assumption** until verified by reading `expiresAt` from a real session during T019/T028.

| Concept | Value | Notes |
| --- | --- | --- |
| Expiration period (`expiresIn`) | Assumed 7 days | Better Auth default (not configurable via Neon Console, CLI, or API); assumption until verified via `expiresAt` in T019/T028 |
| Update / refresh interval (`updateAge`) | Assumed 1 day | Better Auth default (not configurable via Neon Console, CLI, or API); expiry moves to *now + expiresIn* once 24 h have passed since the last refresh — assumption until verified in T019/T028 |
| Application-configured value | `cookies.sessionDataTtl` = 300 s | Signed **session-data cache** TTL; not the session lifetime and must not be presented as one |

**Rationale**
- Better Auth's session-management documentation states: "The session expires after 7 days by default. But whenever the session is used and the `updateAge` is reached, the session expiration is updated to the current time plus the `expiresIn` value." It also documents that `GET /get-session` refreshes the session by default (a database write), unless `disableSessionRefresh` is set.
- `@neon/auth` exposes only `cookies.sessionDataTtl` for caching (`.../next/server/index.d.ts:206,251,344`) and no `expiresIn`/`updateAge` option, because it is a hosted service. The application therefore **must not** attempt to configure lifetime.
- Because the provider is hosted, expiry and renewal are provider behavior; adding timers or cookie arithmetic in the app would duplicate and contradict it (and is explicitly forbidden by FR-015).

**Consequence of not mounting middleware (see R1)**: renewal is persisted by a response carrying `Set-Cookie`. React Server Component reads cannot set cookies, so server-side `getPlayerAuthState()` can observe a session but cannot extend the browser's cookie. Renewal therefore becomes observable only when the browser calls a provider endpoint (`/api/auth/*`), i.e. in the UI Phase (Phase 4) when the client reads the session during activity.

**Alternatives considered**
- *Self-host Better Auth to configure `expiresIn`* — rejected: the spec names Neon Auth as the sole provider; self-hosting would own migrations and the auth server.
- *Reimplement sliding expiry in application cookies* — rejected: duplicates provider behavior, contradicts FR-015, and would desynchronize from the provider's session table.
- *Mount provider middleware purely for renewal* — rejected: it gates every guest (R1).
- *Require re-authentication every 7 days without renewal* — acceptable fallback only if the UI phase finds that provider session reads do not refresh the cookie. It must then be an explicit spec-level statement, not an implementation accident.

**Verification at enablement**: confirm on `dev` by reading `expiresAt` from a real session (T019/T028) that a session read **after** the assumed 1-day `updateAge` extends `expiresAt` and refreshes the cookie's `Max-Age` in the browser response, and that a read **before** the interval leaves both unchanged. Record the observed values; do not claim Better Auth defaults or sliding renewal as verified from documentation alone.

---

## R3 — Account linking on verified email (FR-014)

**Decision**: Rely on the provider's **default** account-linking behaviour; implement no linking logic in the application.

**Rationale**
- Better Auth account linking is **enabled by default**, and "when a user signs in with an OAuth provider whose email matches an existing user (and either the provider verified the email or it is in `trustedProviders`), Better Auth automatically links the OAuth account to that user" (Better Auth users-accounts docs, "Account Linking").
- This matches FR-014 exactly: automatic link on verified email, no link on unverified email.
- Neon's management surface exposes no account-linking toggle, so the default is the operative behaviour; there is nothing for the app to configure or call.
- Consequence to document in quickstart: creating a **second** password account for an email that already exists via Google is rejected by the provider (`USER_ALREADY_EXISTS`); the player is expected to sign in with the linked method rather than create a duplicate.

**Alternatives considered**
- *Manual link UI* — rejected for this phase (no UI) and unnecessary given the default.
- *`disableImplicitLinking`* — not exposed by the managed service and contradicts FR-014.

---

## R4 — Email verification and password recovery (FR-016)

**Decision**: Satisfy FR-016 through branch configuration: enable "Verify email at signup" for email/password in `dev` (using verification codes via shared SMTP so Google/email account linking can also be tested) and use the provider's password-reset flow. The application adds no verification or reset logic.

**Rationale**
- Neon docs: email verification "is **not enabled by default**"; enabling it requires branch settings (`production-checklist`).
- Verification **links** require a custom SMTP provider; verification **codes** work with the shared provider; **password reset works with either** (`production-checklist`, "Email provider requirements").
- The SDK surface includes `sendVerificationEmail`, `requestPasswordReset`, `resetPassword`, `deleteUser` (Neon user-management guide; `@neon/auth` "Available APIs").
- `NEXT-JS.md:197` mentions `emailAndPassword={{ requireEmailVerification: true }}`, but that is a **Better Auth UI** (`AuthProvider`/`Auth`) configuration, not an option of `createAuthClient()` (which takes no options). This feature's UI Phase does not use Better Auth UI — it uses the SDK client plus custom pages — so that setting does not apply. Enforcement remains the branch "Verify email at signup" flag; recorded so the distinction is not lost.

**Alternatives considered**
- *App-side verification tokens* — rejected: duplicates the provider, violates FR-007.

---

## R5 — Google OAuth, branch topology, trusted domains, and environments

**Decision**: Use Neon's existing `dev` branch for local development with Neon's shared Google client in dev, and enable Auth directly on `production` at launch (no `auth-production` branch) with custom Google credentials and custom SMTP. Preview Auth deployments and preview trusted domains are deferred.

**Rationale**:
- Neon states the shared Google client is for development and pre-production only, and production requires own OAuth credentials, custom SMTP, and trusted domains (`production-checklist`, `setup-oauth`, `auth/overview`).
- `NEON_AUTH_BASE_URL` is branch-specific and **copied from Neon Console** (`Settings > Better Auth`) for the specific branch — never constructed by hand.
- The authorized Google redirect URI is Neon's endpoint (`{NEON_AUTH_BASE_URL}/callback/google`, using the branch URL obtained after Auth is enabled — never the app's URL and never constructed beforehand). Therefore, production's final redirect URI is only known after Auth is enabled on `production`.
- Localhost is pre-approved by default (`Allow Localhost` ON for local dev); `production-checklist` requires turning `Allow Localhost` **OFF** on production.
- **Never trust `https://*.vercel.app`** (`configure-domains` rejects it because it would trust every site hosted on Vercel). Preview trusted domains and preview Auth deployments are **deferred**; previews must never branch from `production` (branching clones the entire `neon_auth` schema and users), and the app's guest fallback already covers previews without `NEON_AUTH_*` env vars.
- Enabling Auth on `dev` provisions the `neon_auth` schema and auth data inside the `dev` database (`branching-authentication`), so test users must be cleaned before forking important branches from `dev`.

**Alternatives considered**: Creating dedicated separate auth branches or trusting `*.vercel.app` — rejected (unnecessary branch drift and wildcard security risk).

---

## R6 — Secret handling and separation

**Decision**: Introduce `NEON_AUTH_COOKIE_SECRET` (>= 32 chars), use a different secret per environment, and require it to be distinct from `AUTH_SECRET`. On Windows, generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.

**Rationale**
- `createNeonAuth` throws when `cookies.secret` is shorter than 32 characters (`next/server/index.d.ts:97-154`).
- `AUTH_SECRET` already backs two independent HMAC domains — admin sessions (`features/admin/server/auth-core.ts:56`) and feedback upload tokens (`features/feedback/server/upload-token.ts:55-58`). Reusing it for a third, hosted-cookie domain widens the blast radius of one leaked secret.
- Neither variable may be `NEXT_PUBLIC_*`; the only `NEXT_PUBLIC_*` read in the repo today is the Android APK URL (`lib/marketing/config.ts:29`).

**Alternatives considered**: Reusing `AUTH_SECRET` — rejected for blast-radius and rotation reasons.

---

## R7 — Rendering and caching

**Decision**: Keep server auth reads out of layouts; read state only in leaf Server Components behind `<Suspense>`/`connection()`. Leave `app/layout.tsx` and the marketing layout untouched. The platform layout stays untouched during the Foundation Phase and gains only a client-only null session observer in the UI Phase (T018), which reads no request data server-side.

**Rationale**
- `cookies()`/`headers()` appear in exactly one file today (`features/admin/server/auth.ts`), so all dynamic rendering is confined to `/admin*` and `/login`; platform and marketing routes are static today.
- Next's installed guide warns that a top-level `await` on `cookies()`/`headers()` in a layout delays streaming for the whole segment, and recommends pushing the await into a nested Server Component inside `<Suspense>` (`node_modules/next/dist/docs/app/guides/authentication.md:1367-1372`). It also warns that layout checks do not re-run on navigation (`:1357`).
- Therefore the abstraction is designed to be called from a leaf, and this phase adds no caller at all.

**Alternatives considered**
- *Auth provider in the root layout* — rejected: forces dynamic rendering and a client bundle cost for every guest.
- *Client-only session hook* — rejected for the Foundation Phase (no UI, and it would add a browser request to every page for guests). The UI Phase deliberately uses a single throttled, non-blocking client session surface in the platform shell (the observer), not a per-page hook.

---

## R8 — Runtime and bundling

**Decision**: `runtime = "nodejs"` for the auth handler; keep the existing webpack build; verify that `@neon/auth` bundles before considering any config change.

**Rationale**
- Every route handler in the repo already declares `runtime = "nodejs"`.
- `@neon/auth` is ESM-only (`"type": "module"`) and depends on `better-auth`, `jose`, `zod`.
- The repo builds with `next build --webpack` while `next.config.ts` declares `turbopack: {}`; bundler-specific failures would surface under webpack.

**Alternatives considered**: Adding `serverExternalPackages` pre-emptively — rejected as speculative; it is a fallback (risk R3) only if the build actually fails.

---

## R9 — Node engine requirement

**Decision**: Plan a `package.json` `engines` bump to `>=20.19.0`.

**Rationale**: `@neon/auth` requires `node >=20.19.0` (`node_modules/@neon/auth/package.json:126-128`) while the repo declares `>=20.9.0` (`package.json:68-70`). CI documents Node 22, so the runtime already satisfies it; the declaration is what drifts.

**Alternatives considered**: Ignoring the mismatch — rejected: consumers on 20.9–20.18 would install and then fail at runtime.

---

## R10 — Naming collisions

**Decision**: Use `PlayerAuthState` / `getPlayerAuthState` / `playerAuth`, never bare `session`.

**Rationale**: `session` already means three unrelated things in this codebase: content snapshots (`lib/content/provider.ts`), the admin cookie session (`features/admin/server/auth-core.ts`), and `BombPlaySession` (`features/games/bomb/components/BombPlay.tsx:17`). An unqualified name would be misread in every review.

**Alternatives considered**: `AuthSession` — rejected as ambiguous with the admin session.

---

## R11 — Account deletion (future scope): provider scope vs application scope

**Status**: deferred. Account deletion is not part of this feature (`spec.md` Future Scope). This finding is retained only so a future deletion feature does not misattribute what the provider removes.

**Decision (future intent)**: model deletion as **two owners, one user action**:

| Data | Owner | Deleted by |
| --- | --- | --- |
| User row, session rows, account (sign-in method) rows | Provider (`neon_auth`) | Provider `deleteUser` endpoint |
| Verification records | Provider (`neon_auth`) | Not deleted by `deleteUser`; provider-internal and expiry-bound |
| Scores, match history, shared game records | Application (`public` schema) | An application-owned deletion routine keyed by the provider user id |
| Device-local roster and content cache | Browser | Not identity-scoped; unaffected by account deletion |

**Findings (recorded, not acted on)**
- In `better-auth@1.7.30`, `deleteCurrentUser()` calls `internalAdapter.deleteUser(user.id)` and then `deleteUserSessions(user.id)`; the adapter's `deleteUser` runs a transaction that deletes session rows, account rows, and finally the user row (`dist/api/routes/update-user.mjs`, `dist/db/internal-adapter.mjs`). So provider deletion **would** remove identity, sessions, and linked sign-in methods within the provider schema.
- The endpoint is **disabled unless `user.deleteUser.enabled` is true**, and it returns `NOT_FOUND` otherwise. Neon's management API does not document this flag, so availability remains unverified; this is why deletion is deferred.
- `deleteUser` removes **only** provider rows. It cannot know about application tables, and the managed service exposes no `beforeDelete`/`afterDelete` hook to the application. A future deletion feature must therefore own the deletion of application records.
- No application-owned player records exist today: the `public` schema holds `content_sets`, `questions`, `feedback`, `feedback_attachments`, `notes`, none of which references an account (`db/migrations/0001_init_schema.sql`). The local roster is `localStorage` only.
- Provider and application stores cannot share a transaction, so a future routine must capture the identity id first, then delete with idempotent, retryable application-side deletion, and document the failure path.

**Accepted limitation (preserved)**: copies of shared data already delivered to or cached on another player's device cannot be recalled.

**Alternatives considered**
- *Assume provider deletion cascades into application tables* — rejected: factually false; provider schema knows nothing about `public`.
- *Soft-delete / anonymize shared records instead of removing them* — rejected by the confirmed product decision (records disappear for everyone).
- *Retain shared records with a tombstone* — rejected: contradicts the preserved future intent.
- *Define a retention window now* — no longer applicable; the decided intent is immediate and permanent removal.

---

## R12 — Admin authentication isolation

**Decision**: Player auth lives in `lib/auth/**` with its own cookie namespace (provider-managed `__Secure-neon-auth.*`) and its own secret; no admin module is imported, wrapped, or refactored.

**Rationale**: Admin auth is a self-contained stateless HMAC scheme (`features/admin/server/auth-core.ts`) guarded at three layers (proxy, layout, query/action). Sharing helpers would couple an 8-hour server secret to a hosted service and risk FR-008.

**Alternatives considered**: Reusing the HMAC verifier for player sessions — rejected: incompatible token formats and lifetimes.

---

## R13 — Profile data: permitted retention, minimal contract

**Decision**: Allow the provider to retain Google's `name` and `image` alongside id and email, but keep the internal authentication contract at `{ id, email }`. Future features read profile fields through a separate, explicit accessor.

**Rationale**
- FR-013/FR-017 permit retaining the standard profile and email data and forbid requesting anything beyond it; the application therefore requests no additional scopes and no extra profile input.
- Better Auth's user row already includes `name` and `image`, and Google populates them; the managed service exposes no `mapProfileToUser`-style hook to strip fields, so retention is the provider's behavior and is accepted by the product decision.
- Keeping `PlayerAuthState` minimal prevents the authentication foundation (the thing a future access system consumes) from becoming a profile store, and avoids coupling every consumer to optional fields that can be missing (a Google account may have no image).
- Data categories and intended uses are documented in `data-model.md` §2.2 and §7; disclosure text, consent, and retention periods remain launch-readiness work.
- `app/(marketing)/privacy/page.tsx:49-50` currently asserts a single admin cookie and "not a player account", which becomes false once player sessions ship; that copy must be updated before launch.

**Alternatives considered**
- *Expose name/image in `PlayerAuthState` now* — rejected: no consumer exists, fields are optional, and it would grow the access-system contract prematurely.
- *Strip provider fields at sign-up* — not exposed by the managed service; would require provider-side configuration that does not exist today.

---

## Resolved unknowns

| Unknown from Technical Context | Resolution |
| --- | --- |
| How to integrate the provider without gating guests | R1 (handler only, no middleware) |
| Session expiration and renewal contract | R2 — Better Auth defaults (assumed 7-day `expiresIn`, 1-day `updateAge`; not configurable via Neon Console, CLI, or API), assumption until verified via `expiresAt` in T019/T028; renewal surfaces only through browser-facing provider calls |
| Whether verified-email auto-linking needs app code | R3 — no, provider default |
| Whether email verification/reset need app code | R4 — no, branch configuration |
| Where auth state is read without breaking static rendering | R7 — leaf Server Components only |
| Whether new secrets are required | R6 — yes, `NEON_AUTH_COOKIE_SECRET`, distinct from `AUTH_SECRET` |
| Whether auth needs database tables | No app tables; provider owns `neon_auth` (data-model.md) |
| Where deletion would happen (future scope) | R11 — provider rows via the provider, application records via an application-owned routine; deferred and unverified |
| Whether profile data beyond id/email is retained | R13 — permitted provider-side, not part of the auth contract |