"use client"

import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import AmirElZalam from "@/features/games/amir-el-zalam/AmirElZalam"
import { usePartyStore } from "@/store/party-store"
import { useRequirePlayers } from "@/hooks/use-require-players"
import ScreenHeader from "@/components/layout/ScreenHeader"

export default function AmirElZalamPage() {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "amir-el-zalam")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <ScreenHeader label="أمير الظلام" href="/platform/games/" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <AmirElZalam players={players} />
      </div>
    </main>
  )
}
