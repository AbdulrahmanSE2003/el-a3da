/**
 * Player authentication contract types.
 *
 * Shared by server and client code. This module has no imports and exposes no
 * provider-specific fields: the authentication contract is exactly two states.
 */

export interface PlayerIdentity {
  /** Provider-stable identity key. Never displayed to players. */
  id: string
  /** The only profile attribute exposed by the authentication contract. */
  email: string
}

export type PlayerAuthState =
  { status: "guest" } | { status: "authenticated"; identity: PlayerIdentity }
