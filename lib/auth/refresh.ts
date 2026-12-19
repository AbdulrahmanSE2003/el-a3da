const HOUR = 60 * 60 * 1000

export function createSessionRefresh(request: () => Promise<unknown>, now = Date.now) {
  let nextAttempt = 0
  let pending = false

  return async () => {
    const time = now()
    if (pending || time < nextAttempt) return
    pending = true
    nextAttempt = time + HOUR
    try {
      await request()
    } catch {
      // Background renewal must never interrupt gameplay.
    } finally {
      pending = false
    }
  }
}
