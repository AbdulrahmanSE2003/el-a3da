# Contract: Provider HTTP Surface

**Feature**: `001-optional-auth-foundation`
**Owner**: Neon Auth (the provider). The application only mounts it.

---

## 1. Route

| Item | Value |
| --- | --- |
| Path | `/api/auth/[...path]` |
| File | `app/api/auth/[...path]/route.ts` |
| Methods | `GET`, `POST`, `PUT`, `DELETE`, `PATCH` (re-exported from `auth.handler()`) |
| Runtime | `nodejs` (`export const runtime = "nodejs"`) |
| Rendering | `export const dynamic = "force-dynamic"` |

The handler proxies the provider's own endpoints (sign-up, sign-in, social callback, session, verification, password reset, user update, user deletion, sign-out). The deletion endpoint is part of the re-exported surface but is not exercised by this feature. The application defines **no** additional auth endpoints in this phase.

---

## 2. Request/response contract

- Request and response bodies are the provider's schema; the application does not reshape them.
- Errors are provider-shaped (status + `{ code, message }`). Clients must not depend on internal fields beyond `code`/`status`.
- No application `Cache-Control` override is added; the route is dynamic and the provider sets its own headers.
- No application-level authentication, rate limiting, or CSRF logic is layered on this route in this phase; the provider owns its protections. Any addition requires a threat-model review.

---

## 3. Cookie contract

| Item | Value |
| --- | --- |
| Cookie family | Provider-managed, `__Secure-neon-auth.*` prefix in secure contexts |
| Key cookies | `session_token` (session id), `local.session_data` (signed session cache), `session_challenge` |
| Set by | The provider handler and the provider SDK inside the provider boundary (and, in the UI Phase, client session calls through `/api/auth/*`) |
| Read by | Application code reads them only through `getPlayerAuthState()` in `lib/auth/session.ts`; the provider SDK reads/writes them inside `lib/auth/server.ts` and `app/api/auth/**` |
| Attributes | HTTP-only where the provider sets it; `SameSite` defaults to `lax` when unset (provider-configurable: `strict` \| `lax` \| `none`); `Secure` in secure contexts |

Rules:

1. Application-authored code must never parse, forward, or re-issue these cookies; reading happens only through `getPlayerAuthState()` in `lib/auth/session.ts`, and the provider SDK manages them inside `lib/auth/server.ts` and `app/api/auth/**`.
2. They must never be logged, serialized into props, or referenced in client components.
3. They are independent of `qa3da_admin_session`; no code path may read one as the other.
4. **Renewal lives here.** Under Better Auth defaults, the assumed 7-day session is refreshed only when the browser receives an updated cookie from this route (assumed 1-day `updateAge`, unverified until T019/T028). Server-side reads cannot refresh it.

---

## 4. Session timing on this surface

| Event | Effect |
| --- | --- |
| Sign-in / sign-up | Session created (Better Auth default `expiresIn`: assumed 7 days, unverified until T019/T028); cookie set |
| Session read after the assumed 1-day `updateAge` | `expiresAt` assumed to move to now + 7 days; refreshed cookie returned (to be verified in T019/T028) |
| Session read before the interval elapses | No change |
| Explicit sign-out | Session removed; cookie cleared |
| Deletion (future scope) | Not exercised by this feature; a future deletion feature would remove user, session, and account rows and clear the cookie |

The 7-day `expiresIn` and 1-day `updateAge` are **Better Auth defaults**, **not configurable through the Neon Console, CLI, or API**, and remain an assumption until verified by reading `expiresAt` from a real session in T019/T028 (see `research.md` R2).

---

## 5. Guest non-interference guarantees

- Mounting this route does not gate any page: it is an API namespace, not middleware.
- No route matcher redirects guests; `proxy.ts` remains admin-only.
- A request with no auth cookies must be unaffected by the route's existence.
- If the provider is unreachable, only calls to this route fail; page rendering and gameplay do not (the abstraction returns `guest`).

---

## 6. Deletion on this surface (future scope — not exercised)

- The handler re-exports the provider's HTTP methods, including the `POST /api/auth/delete-user` endpoint (the provider exposes no `DELETE` verb for this), but this feature neither calls nor verifies deletion.
- Deletion is deferred because provider identity deletion and its cascade are unverified; `spec.md` Future Scope records the preserved intent.
- If a future feature enables it: it would remove **provider rows only**; application-owned player records must be deleted by an application-owned routine keyed by the identity id captured while the session still exists.
- The provider exposes no callback into the application on the managed service, so ordering, idempotency, and retry would be application-owned.
- Irreversible; no soft-delete or restore path is intended.

---

## 7. Environment

| Variable | Required when | Constraint |
| --- | --- | --- |
| `NEON_AUTH_BASE_URL` | auth is enabled | Branch-scoped URL copied from Neon Console for the specific branch (`dev` in development, `production` at launch; never constructed) |
| `NEON_AUTH_COOKIE_SECRET` | auth is enabled | >= 32 characters; different secret per environment, distinct from `AUTH_SECRET` (Windows: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`) |

Absent variables mean "auth disabled": the route must not be exercised and `getPlayerAuthState()` returns `guest`.

---

## 8. Out of scope for this contract

- Sign-in/sign-up UI and any `/auth/*` page routes.
- Session refresh middleware.
- Webhooks, logs export, organization, admin, JWT, or OAuth-provider plugins.
- Feature Access decisions.
- Account deletion (future scope; provider and application ownership).
- Application-owned record deletion implementation.
