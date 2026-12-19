import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { signOutPlayer } from "@/lib/auth/client"

export function useSignOut() {
  const router = useRouter()
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function signOut() {
    if (busy.current) return
    busy.current = true
    setPending(true)
    setError(null)
    try {
      await signOutPlayer()
      router.push("/platform")
      router.refresh()
    } catch {
      setError("تعذّر تسجيل الخروج. حاول مرة أخرى.")
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return { signOut, pending, error }
}
