# Feature Specification: Optional Authentication Foundation

**Feature Branch**: `001-optional-auth-foundation`

**Created**: 2026-12-13

**Status**: Draft — authentication methods, provider, sign-in motivation, session policy, verification/recovery lifecycle, and profile-data use confirmed; **account deletion deferred to future scope**; open questions remain (additional social providers, roles, roster relationship, privacy/retention, provider deletion strategy)

**Input**: User description: "Introduce Authentication for El Qa3da Web using Neon Auth, initially optional; preserve guest access to all existing games; keep Authentication separate from a future Feature Access System; no UI or implementation in this phase."

## Background & Current State *(non-normative context)*

This section records what the investigation found, so confirmed facts are separated from pending decisions. It is context only and does not add requirements.

- **Confirmed — Neon platform is integrated.** The application already uses Neon PostgreSQL for content and admin data, and Neon Object Storage for feedback attachments. Database access is server-only.
- **Confirmed — the selected authentication provider is Neon Auth.** No second provider and no custom authentication are to be introduced.
- **Confirmed — authentication methods are Email + Password and Social Login, starting with Google OAuth.** These are the player-facing sign-in methods for this feature.
- **Confirmed — authentication development targets the existing Neon `dev` branch (Git branch `feature/auth-foundation` is unchanged).** Enabling Auth on `dev` adds the `neon_auth` schema and auth data inside the `dev` database, so test users must be cleaned before forking important branches from `dev`. Connection details and credentials are intentionally excluded from this specification.
- **Confirmed — end-user authentication is NOT yet implemented.** No player account or player session exists today. There are no account/user tables in the schema, and no Neon Auth client is present in the application code.
- **Confirmed — an admin authentication system already exists and is separate.** A single administrator signs in to the internal dashboard through a self-contained session mechanism. This is not player authentication and is out of scope for this feature.
- **Confirmed — there is no feature-access, entitlement, gating, or role system for players today.** All games and content are open to anyone.
- **Confirmed — player sessions follow Better Auth defaults (assumed seven-day `expiresIn` and one-day `updateAge`, not configurable through the Neon Console, CLI, or API).** Both values are an assumption until verified by reading `expiresAt` from a real session during enablement verification (T019/T028); no custom session logic is introduced.
- **Confirmed — profile data may include provider-supplied Google profile fields.** The account retains the provider user identifier (`id`) and email address (the email address is the login identifier), and may retain the name and profile image Google returns under standard profile and email permissions. No additional scopes are requested.

## Clarifications

### Session 2026-12-13

- Q: Since no feature is gated in this phase, what reason should players be given to sign in at launch? → A: Voluntary "account ready for later" — an optional, non-blocking sign-in entry point exists and transparently states the account becomes useful later; nothing is gated at launch.
- Q: If a player registers with Email + Password for an address that later signs in with Google (same email), what should happen? → A: Same account — identities with the same verified email resolve to one Player Identity automatically; an unverified email never triggers automatic linking.
- Q: How long should an optional player sign-in session last? → A: Better Auth defaults (assumed seven-day expiration period, renewed through the one-day `updateAge` refresh interval while the player remains active — not configurable through the Neon Console, CLI, or API, and treated as an assumption until verified via `expiresAt` on a real session); sessions survive browser restart and end on explicit sign-out. The application adds no custom session timers.
- Q: How should account verification and password recovery work at launch? → A: Provider-default lifecycle — email verification for password sign-ups and email-based password reset. Account deletion is explicitly deferred to future scope (see Future Scope).
- Q: What profile data should be stored for a player account? → A: The provider user identifier and email address (the email address is the login identifier), plus the provider-supplied Google name and profile image. Only standard profile and email permissions are requested; the application does not require additional profile input.
- Q: How should retained profile data be treated with respect to privacy? → A: Retaining useful profile information for potential future features is acceptable in principle. Data categories and intended uses are documented in this specification; concrete disclosures, consent wording, and retention periods are defined at launch readiness.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Guests play without an account (Priority: P1)

An existing or new visitor opens El Qa3da and plays every existing game and content area — Casino (كافيه الألعاب), Bomb (قنبلة), Amir El Zalam (أمير الظلام), Ekni3ni (إقنعني), Topics (مواضيع), Challenges (تحديات), Sheikh El Hara (شيخ الحارة), Zad El Qa3da (زاد القعدة), and the local Players roster — without creating an account, signing in, or encountering a mandatory sign-in wall.

**Why this priority**: This is the baseline behavior today. The feature must not regress guest access. This story alone is a viable outcome: introducing the capability while changing nothing for guests.

**Independent Test**: Open the app in a browser with no account or session, then confirm every existing game and content route is reachable and fully playable with zero authentication prompts.

**Acceptance Scenarios**:

1. **Given** a visitor with no account, **When** they open any existing game or content area, **Then** they can start and finish the experience without signing in.
2. **Given** the local party roster, **When** a guest adds players and plays a game, **Then** no authentication is required at any step.
3. **Given** an app load with no account or session, **When** the page renders, **Then** no sign-in wall blocks content or gameplay.

---

### User Story 2 - Voluntary sign-in for interested players (Priority: P2)

A player who chooses to can create an account or sign in, entirely at their discretion. Declining, cancelling, or failing to sign in has no effect on gameplay.

**Why this priority**: Introduces the optional authentication capability without changing the guest experience. It is additional value layered on top of P1, not a prerequisite for it.

**Independent Test**: From an optional entry point, a player can complete a sign-in and afterwards plays exactly as a guest; skipping or cancelling leaves the experience unchanged. Account linking, session persistence, verification, recovery, and profile data are exercised by the scenarios below; account deletion is future scope.

**Acceptance Scenarios**:

1. **Given** a guest, **When** they choose to sign in, **Then** they can authenticate through the configured provider and, on success, are recognized as signed in.
2. **Given** a signed-in player, **When** they play any game, **Then** gameplay behaves identically to guest play.
3. **Given** a player who decides not to sign in, **When** they continue using the app, **Then** nothing is blocked, limited, or degraded.
4. **Given** a player who registered with Email + Password for an email address the provider reports as verified, **When** they later sign in with Google using the same address, **Then** they are recognized as the same player and keep the same account.
5. **Given** a player who registered with Email + Password for an email address that is not verified, **When** someone signs in with Google using that same address, **Then** the two identities are not joined automatically.
6. **Given** a signed-in player, **When** they close and reopen the browser and return within the seven-day expiration period, **Then** they are still signed in without authenticating again.
7. **Given** a signed-in player who remains active across the provider's session-refresh interval, **When** the session is refreshed, **Then** the expiration moves forward without a repeated sign-in prompt.
8. **Given** a signed-in player who has been inactive beyond the seven-day expiration period, **When** they return, **Then** the session is no longer valid, they continue as a guest, and no gameplay is blocked.
9. **Given** a player creating an account with Email + Password, **When** they have not verified their email address, **Then** the sign-up is not completed until verification succeeds.
10. **Given** a player with a password-based account who forgot their password, **When** they request recovery, **Then** they can reset the password through an email-based recovery flow.
11. **Given** a player who signed in with Google under the standard profile and email permissions, **When** the provider user record is inspected, **Then** the display name and profile image are retained provider-side without requesting additional permissions.
12. **Given** a guest who encounters the optional sign-in entry point, **When** they read it and dismiss it, **Then** its copy states that the account becomes useful later, and they continue with gameplay unchanged and no further prompt.

---

### User Story 3 - Foundation for a future Feature Access System (Priority: P3)

The product owner can later require authentication — or other access conditions — for selected features, without redesigning authentication and without affecting guest access to unrelated features.

**Why this priority**: Prepares the architecture so a future access system can be added cleanly. It delivers no direct user-facing value on its own but protects future work.

**Independent Test**: An architecture review confirms that authentication state is consumable through an internal abstraction, and that individual features do not import provider-specific details or access rules.

**Acceptance Scenarios**:

1. **Given** authentication is implemented, **When** a future access rule is introduced for one feature, **Then** other features and all guests remain unaffected.
2. **Given** a feature needs to know whether a player is signed in, **When** it does so, **Then** it relies on an internal abstraction rather than provider-specific code.

---

### Edge Cases

- A guest plays for a while, then an optional sign-in session expires or is revoked mid-play — gameplay must continue unaffected.
- An optional sign-in is cancelled or fails — the player continues seamlessly as a guest with no error wall.
- The same device/browser is used first by a guest, then by a signed-in player (or vice versa) — state transitions must not corrupt gameplay or the local roster.
- A signed-in player signs out during a game — the game must continue as a guest, or the effect must be clearly non-blocking.
- The authentication provider is temporarily unavailable — guests must be entirely unaffected, and optional sign-in should fail gracefully.
- A player has an account but chooses to use the app as a guest — this must be allowed and must not force sign-in.
- Existing admin authentication must never be conflated with, replaced by, or broken by player authentication.
- Content synchronization and the local party roster must behave identically for guests and signed-in players.
- A player registers with Email + Password for an email already tied to a Google identity, but that email is not verified — the identities must not be linked automatically.
- A Google account has no profile image, or the image later becomes unavailable — the application must tolerate missing profile fields.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow all existing gameplay and content browsing without any authentication (guest access).
- **FR-002**: The system MUST NOT introduce a mandatory sign-in gate on any existing game or content flow.
- **FR-003**: The system MUST provide an optional, non-blocking entry point for a player to authenticate; the supported methods are defined in FR-011 and the selected provider is defined in FR-007.
- **FR-004**: The system MUST keep the guest experience functionally identical whether or not a player is signed in (guest parity; FR-001 covers access, this covers parity).
- **FR-005**: The system MUST expose authentication state to the application through an internal abstraction that is independent of provider-specific details.
- **FR-006**: The system MUST keep Authentication and Feature Access as separate responsibilities; individual features MUST NOT depend directly on the provider or on access rules.
- **FR-007**: The system MUST use the existing Neon integration as the authentication provider and MUST NOT introduce another provider or a custom authentication system.
- **FR-008**: The system MUST NOT alter, replace, or interfere with existing administrator authentication.
- **FR-009**: Optional sign-in cancellation or failure MUST be non-blocking and MUST NOT degrade guest access.
- **FR-010**: The system SHOULD allow future access conditions (not limited to authentication) to be added without redesigning authentication.
- **FR-011**: The system MUST support player authentication via Email + Password and via Social Login, through the selected provider. Google OAuth is required at launch; additional social sign-in providers are deferred (see Open Questions).
- **FR-012**: The system MUST offer players a clear, defined reason to sign in while it remains optional: a voluntary "account ready for later" entry point whose copy transparently states that the account becomes useful later. The entry point MUST be dismissible and MUST NOT gate, block, or delay any gameplay or content step. No feature is gated at launch.
- **FR-013**: The system MUST store the player's provider user identifier (`id`) and email address (the email address is the login identifier), and MAY retain the provider-supplied Google name and profile image for future features. It MUST NOT request OAuth permissions beyond standard profile and email, and MUST NOT require players to provide additional profile fields.
- **FR-014**: The system MUST treat Email + Password and Social Login identities that share the same verified email as a single player identity, and MUST NOT automatically link identities on an unverified email.
- **FR-015**: The system MUST rely on the provider's managed session lifecycle (Better Auth defaults: assumed seven-day `expiresIn` and one-day `updateAge`, not configurable through the Neon Console, CLI, or API, and treated as an assumption until verified by reading `expiresAt` from a real session in T019/T028). Sessions MUST survive browser restart and MUST terminate on explicit sign-out. The application MUST NOT implement custom session timers or expiry logic.
- **FR-016**: The system MUST require email verification for password-based sign-ups and MUST provide email-based password recovery. Account deletion is explicitly out of scope for this feature and is preserved as future intent only (see Future Scope).
- **FR-017**: The system MUST document the categories of player data it stores and their intended uses, and MUST NOT collect data outside those categories or request permissions beyond standard profile and email. Concrete disclosure text, consent, and retention periods are defined at launch readiness.

### Key Entities *(include if feature involves data)*

- **Guest**: A first-class participant with no account or signed-in session. Guests must retain full access to all existing games and content.
- **Player Identity (Account)**: A signed-in player recognized by the authentication provider. Email + Password and Google OAuth identities that share the same **verified** email resolve to a single Player Identity (automatic linking); an unverified email never triggers automatic linking. It stores the provider user identifier and the email address (the email address is the login identifier), plus the provider-supplied Google name and profile image (see FR-013), and has a defined lifecycle (verification and password recovery — see FR-016). It exists only when a player opts in. Account deletion is a separate future concern.
- **Player-Associated Game Data (future scope)**: Application-owned records tied to a player identity — for example scores, match history, and records shared with other players. No such data exists today and none is introduced by this feature. The preserved future intent is that such records are keyed by the player identity and deleted if the account is deleted, even though other players then lose the corresponding entries from their histories (see Future Scope).
- **Authentication Session**: The signed-in state of a player on a given device/browser. It is optional and independent of gameplay. Under Better Auth defaults (not configurable via Neon Console, CLI, or API), a session is assumed to expire after seven days and refresh on a one-day `updateAge` interval while active (both remain an assumption until verified via `expiresAt` on a real session), survives browser restart, and ends on explicit sign-out (see FR-015). Expiration period and refresh interval are distinct and both provider-managed.
- **Access Decision (future)**: A distinct, separate concern that may later combine authentication state with other conditions to allow or deny a specific feature. Explicitly out of scope for this feature but must not require redesigning authentication.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of existing game and content routes remain fully playable by a guest with zero authentication prompts.
- **SC-002**: A guest can complete a full session of every existing game without creating an account or signing in.
- **SC-003**: Optional sign-in is skippable — zero gameplay or content steps require it.
- **SC-004** *(post-launch outcome metric)*: There is no increase in blocked or abandoned sessions caused by authentication (target: zero regression versus today's guest-only experience). This is an outcome measured after launch; it is not a buildable acceptance requirement of the Authentication Foundation.
- **SC-005**: An architecture review confirms that features depend only on an internal authentication abstraction and not on provider-specific details or access rules.
- **SC-006** *(deferred to launch readiness)*: Measurement of the share of interested players who start and successfully complete optional sign-in is deferred to a separate launch-readiness decision. This feature introduces no analytics or tracking and does not claim this criterion.
- **SC-008**: A signed-in player remains signed in across browser restarts for the provider's session lifetime (Better Auth default: assumed seven-day `expiresIn`, with `expiresAt` moving forward on the assumed one-day `updateAge` interval and no repeated sign-in prompt on activity — both treated as assumptions until verified via `expiresAt` on a real session in T019/T028).
- **SC-009**: The Google consent screen requests only standard profile and email permissions; no additional scopes appear.

SC-007 is intentionally absent from this list: it belongs to the deferred account-deletion feature and is recorded as a future criterion under Future Scope below.

## Future Scope — Account Deletion (deferred)

Account deletion is **explicitly out of scope for this feature** and is not a current requirement, acceptance criterion, or task. It is deferred because provider identity deletion and its cascading behaviour are not yet verified for the managed Neon Auth branch.

The following intent is preserved for a future account-deletion feature:

- Deletion must be permanent, player-initiated, and irreversible; no soft-delete or restore path is intended.
- It must remove the provider identity (user, sessions, and linked sign-in methods) **and** all application-owned player-associated data, including shared game records, scores, and history, even though those records then disappear from other players' histories.
- It is subject to a verified provider-side deletion strategy (`deleteUser` availability, provider artifacts such as verification records, and cascade behaviour) and to an application-owned deletion routine.
- Provider verification artifacts remain provider-internal and expiry-bound; they are not controlled by the application.
- Copies of shared data already delivered to or cached on another player's device are outside the application's control and are accepted as a limitation.
- No application-owned player records exist today. Any future feature that stores them must join the deletion routine and be reviewed against the future criterion below before shipping.

**Future criterion (deferred) — SC-007**: after an account deletion, zero player-associated records (including shared game records, scores, and history) remain retrievable from application-owned stores; device-cached copies remain out of scope.

**Future scenarios (not current acceptance criteria)**:

- A signed-in player confirms deletion: the account is permanently deleted, cannot be used to sign in again, and all player-associated data is removed subject to the verified provider strategy.
- A player whose account was deleted later signs in: they are treated as a new guest and no previous data is restored.

No investigation, schema, routine, or UI for deletion is included in this feature.

## Assumptions

- The Neon platform (database and storage) is already integrated; only end-user authentication remains to be built.
- Neon Auth is the confirmed, sole authentication provider; no alternative provider or custom authentication will be added.
- Authentication methods are confirmed: Email + Password and Social Login, starting with Google OAuth.
- Authentication development uses the existing Neon `dev` branch (enabling Auth adds the `neon_auth` schema and data inside `dev`, so test users must be cleaned before forking important branches from `dev`); at launch, production enables Auth on the `production` branch itself (no `auth-production` branch) with its own Google credentials and custom SMTP; preview deployments with Auth are deferred (never branched from `production`, and guest fallback already covers previews without env vars); secrets and connection details are never recorded in specifications.
- Existing administrator authentication and the internal admin dashboard are separate and out of scope.
- Guests remain the default and majority experience; optional sign-in is an add-on, not a migration.
- **Terminology**: "Player Identity" is the signed-in entity; "account" is user-facing copy for the same entity; "guest" means no signed-in identity. These terms are used consistently and are not separate concepts.
- This specification defines behavior and requirements only; it does not itself produce user interface, visual design, or implementation. UI and implementation are separate, later, gated phases.
- Phase terms used in this specification: *specification* (this document set), *Foundation Phase* (provider boundary and internal abstraction, no UI), *UI Phase* (optional sign-in interface), *launch readiness* (privacy, consent, and measurement decisions), and *future scope* (deferred work such as account deletion).
- Content delivery, game engines, the local party roster, and content synchronization must remain functionally unchanged for guests.
- Where this specification leaves a decision open, no default is silently chosen; it is listed as an open question for product input.
- Sign-in motivation at launch is the voluntary "account ready for later" message; no feature is gated, and any optional entry point must remain non-blocking.
- Player sessions rely on Better Auth defaults (assumed seven-day `expiresIn` and one-day `updateAge`, not configurable via Neon Console, CLI, or API; treated as an assumption until verified via `expiresAt` on a real session in T019/T028); no custom session behavior is implemented.
- Retained profile data is limited to the provider user identifier, the email address (login identifier), and the Google name and profile image supplied under standard permissions; no broader collection is implied.
- Account deletion is deferred to a future feature. The preserved intent is permanent removal of all player-associated application data, including shared records, scores, and history, subject to a verified provider deletion strategy.
- Privacy disclosures, consent wording, and retention periods are deliberately deferred to the launch-readiness phase (see Open Questions).

## Open Questions

These are the remaining unresolved product decisions that require input. They are intentionally not answered in this specification.

None of these open questions block the Foundation Phase (Phases 1–3); they affect provider configuration or later phases and are recorded so they are not silently defaulted. Item 5 is the future deletion-feature prerequisite and is not investigated here.

1. **Additional social providers** — Which additional social sign-in providers, if any, should be considered after launch? Google OAuth is required at launch and no other provider is in scope for this feature.
2. **Roles** — Are there player roles or just a single "signed-in player" state for now? How would roles relate to the future access system?
3. **Roster relationship** — Does a signed-in account relate to the existing local party roster (sync, import, or separate)? Or is roster/account linkage out of scope for this feature?
4. **Privacy disclosures and retention** — What consent wording, privacy-policy text, and concrete retention periods apply at launch readiness? Data categories and intended uses are defined in this specification; the legal wording is not.
5. **Provider deletion strategy** — Account deletion is deferred. Before a future deletion feature is designed, its owner must verify whether user-facing `deleteUser` is available, which provider artifacts remain, and how application-owned records are removed. No such investigation is part of this feature.
