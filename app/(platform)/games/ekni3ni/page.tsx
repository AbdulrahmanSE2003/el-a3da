"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import Header from "@/components/layout/Header"
import Ekni3niSection from "@/features/games/ekni3ni/Ekni3niSection"
import { SoundProvider } from "@/lib/sounds"
import { usePartyStore } from "@/store/party-store"

export default function Ekni3niPage() {
  const router = useRouter()

  const players = usePartyStore((state) => state.players)

  useEffect(() => {
    if (players.length === 0) {
      router.replace("/players?redirect=/games/ekni3ni")
    }
  }, [players.length, router])

  if (players.length === 0) {
    return null
  }

  return (
    <SoundProvider>
      <main className="relative min-h-dvh overflow-hidden bg-paper px-5 py-6 text-ink">
        <GridPattern />
        <BackgroundAtmosphere />

        <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-3">
          <Header stamp="EKNE3NI" href="/games" linkText="الألعاب" />

          <Ekni3niSection />
        </div>
      </main>
    </SoundProvider>
  )
}
