"use client"
import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import Header from "@/components/layout/Header"
import Ekni3niSection from "@/features/games/ekni3ni/Ekni3niSection"
import { usePartyStore } from "@/store/party-store"
import { useRequirePlayers } from "@/hooks/use-require-players"

export default function Ekni3niPage() {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "ekni3ni")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper px-5 py-6 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-3">
        <Header stamp="EKNE3NI" href="/platform/games" linkText="الألعاب" />

        <Ekni3niSection />
      </div>
    </main>
  )
}
