import { useRouter } from "next/navigation"
import { useEffect } from "react"

export function useRequirePlayers(playersCount: number, redirectTo?: string) {
  const router = useRouter()

  useEffect(() => {
    if (playersCount === 0) {
      router.replace(
        `/platform/players${redirectTo ? `?redirect=/platform/games/${redirectTo}` : ""}`
      )
    }
  }, [playersCount, router, redirectTo])

  return playersCount > 0
}
