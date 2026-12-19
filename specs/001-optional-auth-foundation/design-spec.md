# Impeccable Design Specification: Optional Player Authentication

**Feature**: `001-optional-auth-foundation` (Phase 4 — UI & Browser Session Integration)  
**Status**: Design brief ready for review (no UI code implemented)  
**Mode**: **Operate** (fast, clear, zero-friction, guest-first)

---

## 1. Confirmed Design Decisions

1. **Entry Point & Status Placement**:
   - **Platform Home (`/platform`)**: Add a compact, non-blocking **account pill** in the top utility row alongside `DownloadModal` and `ChangelogModal` (`app/(platform)/platform/page.tsx`).
     - Guest state: subtle outline pill (`حسابك` / `دخول اختياري`) linking to `/platform/account`.
     - Authenticated state: subtle copper-tinted pill showing a compact user icon + truncated email/label linking to `/platform/account`.
   - **Settings (`/platform/settings`)**: Add a dedicated **"الحساب" (Account)** section at the top of `SettingsContent` (`features/settings/components/settings-content.tsx`) above Appearance:
     - Guest: short 1-line explanation ("اختياري — اللعب شغال عادي من غير حساب، وحسابك هيفيدك في المزايا الجاية") + CTA button to `/platform/account/sign-in`.
     - Signed in: shows player email, session status badge, link to `/platform/account`, and non-blocking **"تسجيل الخروج"** button.
   - **Header (`components/layout/Header.tsx`)**: Support an optional compact account status/sign-out affordance (or link to `/platform/account`) on `/platform/account/*` and sub-pages without crowding the theme/sound toggles or breaking the `max-w-xl` mobile header.
   - **Bottom Nav (`HomeBottomNav.tsx`)**: **Unchanged** (keeps the 5 existing tabs).

2. **Route Topology (`/platform/account/*`)**:
   - `/platform/account` — **Account Hub** (server/client-safe overview: if Guest → voluntary "account ready for later" invitation + "تسجيل الدخول / إنشاء حساب" + "كمل كضيف"; if Authenticated → email, linked sign-in notice, "تسجيل الخروج", "الرجوع للرئيسية").
   - `/platform/account/sign-in` — **Sign In & Sign Up** (tabbed or segmented switch between **تسجيل الدخول** and **حساب جديد**, plus **الدخول بحساب Google**, forgot-password link to `/platform/account/reset-password`, and prominent **"كمّل اللعب كضيف"** exit link).
   - `/platform/account/verify-email` — **Email Verification** (primary 6-digit OTP code input + email display + resend code button with cooldown timer; also auto-handles `?token=` verification links if present).
   - `/platform/account/reset-password` — **Password Reset** (2-step flow: request reset email/code → enter code/token + new password, or handle `?token=` reset links directly).
   - **Static Rendering Guarantee**: All `/platform/account/*` routes use `"use client"` interactive leaves (consuming `usePlayerSession()` from `lib/auth/client.ts`) and **never** call `cookies()`, `headers()`, or `connection()` in layouts so `/platform/*` stays static (`○`).

3. **Guest-First & Non-Blocking Rules**:
   - **Zero gates**: No route redirects a guest to `/platform/account/sign-in`.
   - **Cancel / Dismiss**: Every auth screen includes a clear **"كمّل كضيف"** / **"رجوع"** link to `/platform` (or safe `redirectTo` within `/platform/*`, validated against `//` and external origins).
   - **Provider Outage / Unconfigured**: If `NEON_AUTH_*` is missing or the provider fails, `usePlayerSession()` resolves to `guest`; sign-in actions show a calm inline alert with **"كمّل كضيف"** so gameplay is never blocked.
   - **No Account Deletion UI**: Explicitly omitted (future scope).

---

## 2. User Flows

1. **Guest → Sign Up (Email + Password) → Verify**:
   `/platform` (pill) or `/platform/settings` → `/platform/account/sign-in` (tab: `حساب جديد`) → submit email + password → redirect to `/platform/account/verify-email?email=...` → enter 6-digit code → success `StatePanel` → redirect to `/platform/account` or `/platform`.
2. **Guest → Sign In (Email + Password)**:
   `/platform/account/sign-in` (tab: `تسجيل الدخول`) → submit credentials → if unverified, offer direct link to `/platform/account/verify-email?email=...` → on success, redirect to safe `redirectTo` (default `/platform`).
3. **Guest → Google OAuth**:
   Click `GoogleSignInButton` (`المتابعة بحساب Google`) → `authClient.signIn.social({ provider: "google", callbackURL })` → returns to `/platform/account` (or `redirectTo`).
   - Same verified email as an existing email/password account links automatically provider-side.
   - Unverified email does not auto-link (show clear guidance to verify email first).
4. **Password Reset**:
   `/platform/account/sign-in` (`نسيت كلمة المرور؟`) → `/platform/account/reset-password` → enter email → send reset → enter code/new password (or land via `?token=`) → success → back to sign-in.
5. **Sign Out**:
   From `/platform/account`, `/platform/settings`, or `Header` → `authClient.signOut()` → immediately switches UI to Guest without blocking or leaving active content/roster.

---

## 3. Visual & Component Architecture

### Reused Components & Patterns
- `Header` (`components/layout/Header.tsx`) with `stamp="ACCOUNT"` / `"SIGN IN"` / `"VERIFY"` / `"RESET"`
- `HomeBottomNav`, `GridPattern`, `BackgroundAtmosphere`
- `Button` (`default`, `outline`, `ghost`, `link`), `Input`, `Label`, `Badge`, `Separator`
- `StatePanel` (`tone="copper"` for verification/reset success, `tone="danger"` for unrecoverable errors, `StateLinkButton` for "كمّل كضيف")
- Form pattern from `app/(auth)/login/login-form.tsx`: `dir="ltr"` + `text-start` on email/password/OTP inputs, `role="alert" aria-live="polite"` inline error box (`border-2 border-danger-brand/40 bg-danger-brand/5`).

### New Components (Planned for Phase 4)
- `lib/auth/client.ts` (`"use client"`): `createAuthClient()` + `usePlayerSession()` (returns `{ status: "guest" } | { status: "authenticated", identity: { id, email } }`, plus `visibilitychange`/focus throttled refresh ≤ 1/hour).
- `components/auth/auth-session-observer.tsx` (`"use client"`, renders `null`): mounts in `app/(platform)/platform/layout.tsx` (T018).
- `components/auth/auth-entry-pill.tsx`: compact header/home pill for `/platform` & `Header`.
- `components/auth/google-sign-in-button.tsx`: `Button` (`variant="outline"`) with Google icon + loading state (T024).
- `components/auth/account-card.tsx` / `sign-in-form.tsx` / `verify-email-form.tsx` / `reset-password-form.tsx`: modular client forms under `components/auth/` (or `features/auth/components/`).
- `features/settings/components/account-section.tsx`: Settings "الحساب" section.

---

## 4. Material States, Responsiveness & Accessibility

| State | UI Behavior |
| --- | --- |
| **Initial / Unconfigured** | Renders as Guest immediately with zero loading wall; no layout shift. |
| **Loading (Submit)** | Submit button shows spinner/Arabic progress text (`جاري التسجيل...`), inputs disabled, double-submit prevented. |
| **Validation Error** | Inline field/form error (`aria-invalid="true"`, `role="alert" aria-live="polite"`), Arabic message, focus preserved. |
| **Provider Error / Outage** | Non-blocking `role="alert"` message ("الخدمة مش متاحة دلوقتي — تقدر تكمل لعب كضيف عادي") + **"كمّل كضيف"** button. |
| **Verification Pending** | Clear email target display, 6-digit numeric OTP input (`inputMode="numeric"`, `autoComplete="one-time-code"`, `dir="ltr"`), 60s resend cooldown. |
| **Success** | `StatePanel` (`tone="copper"`) or immediate navigation to safe `redirectTo` (`/platform`). |
| **Responsive** | Tested at `320px`–`430px` mobile and desktop `max-w-xl`; `h-12` (48px) touch targets; `pb-24` clears `HomeBottomNav`. |
| **Accessibility** | Semantic `<main>`, `<h1>` per page, explicit `<Label htmlFor>`, `focus-visible:ring-[3px] focus-visible:ring-copper/50`, `aria-live="polite"` status/error regions, keyboard-navigable tabs. |

---

## 5. Implementation Tasks Ready After Approval

Once this design is approved, **Phase 4** tasks in `tasks.md` can proceed in order:
1. **T017**: `lib/auth/client.ts` (`createAuthClient` + `usePlayerSession`)
2. **T018**: `components/auth/auth-session-observer.tsx` mounted in `app/(platform)/platform/layout.tsx`
3. **T021**: `/platform/account` and `/platform/account/sign-in` + entry pill & Settings Account section
4. **T022, T023, T024** (parallel after T021): `/platform/account/verify-email`, `/platform/account/reset-password`, `components/auth/google-sign-in-button.tsx`
5. **T025**: Signed-in state & sign-out control in `components/layout/Header.tsx`
6. **T019 / T020 / T026–T033**: Scheduled session renewal check, focus/visibility refresh, contract/outage/cancellation/two-mode regression checks, and privacy page copy update.
