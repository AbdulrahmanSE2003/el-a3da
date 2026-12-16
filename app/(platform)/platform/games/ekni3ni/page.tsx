"use client"
import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import RootHeader from "@/components/layout/RootHeader"
import Ekni3niSection from "@/features/games/ekni3ni/Ekni3niSection"
import { usePartyStore } from "@/store/party-store"
import { useRequirePlayers } from "@/hooks/use-require-players"
import ScreenHeader from "@/components/layout/ScreenHeader"

export default function Ekni3niPage() {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "ekni3ni")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <ScreenHeader label="اقنعني" href="/platform/games" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <Ekni3niSection players={players} />
      </div>
    </main>
  )
}
