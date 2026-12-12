"use client"

import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import Header from "@/components/layout/Header"
import Casino from "@/features/games/casino/components/Casino"
import { useRequirePlayers } from "@/hooks/use-require-players"
import { usePartyStore } from "@/store/party-store"

const CasinoPage = () => {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "casino")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper px-5 py-6 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3">
        <Header stamp="CASINO" href="/platform/games" linkText="الألعاب" />
        <Casino />
      </div>
    </main>
  )
}

export default CasinoPage
