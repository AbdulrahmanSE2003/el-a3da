import type { PlayerAuthState } from "./types"

export function mapPlayerSession(data: unknown): PlayerAuthState {
  if (data && typeof data === "object" && "session" in data && data.session &&
      typeof data.session === "object" && "user" in data) {
    const { user } = data
    if (user && typeof user === "object" && "id" in user && "email" in user) {
      const { id, email } = user
      if (typeof id === "string" && id.trim() && typeof email === "string" && email.trim()) {
        return { status: "authenticated", identity: { id, email } }
      }
    }
  }
  return { status: "guest" }
}
