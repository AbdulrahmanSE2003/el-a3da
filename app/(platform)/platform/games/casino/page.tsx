"use client"

import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import ScreenHeader from "@/components/layout/ScreenHeader"
import Casino from "@/features/games/casino/components/Casino"
import { useRequirePlayers } from "@/hooks/use-require-players"
import { usePartyStore } from "@/store/party-store"

const CasinoPage = () => {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "casino")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <ScreenHeader label="كازينو الألعاب" href="/platform/games" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <Casino players={players} />
      </div>
    </main>
  )
}

export default CasinoPage
