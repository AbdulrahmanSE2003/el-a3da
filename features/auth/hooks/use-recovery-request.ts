import { useCallback, useRef, useState } from "react"
import { authError } from "../lib/auth-errors"

export function useRecoveryRequest(initialPending = false) {
  const busy = useRef(false)
  const [pending, setPending] = useState(initialPending)
  const [error, setError] = useState<string | null>(null)

  const run = useCallback(async (
    operation: () => Promise<{ error: unknown }>,
    fallback: string,
    onSuccess: () => void,
  ) => {
    if (busy.current) return
    busy.current = true
    setPending(true)
    setError(null)
    try {
      const result = await operation()
      if (result.error) setError(authError(result.error, fallback))
      else onSuccess()
    } catch (cause) {
      setError(authError(cause, fallback))
    } finally {
      busy.current = false
      setPending(false)
    }
  }, [])

  return { pending, error, setError, run }
}
