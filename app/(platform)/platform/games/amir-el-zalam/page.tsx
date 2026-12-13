"use client"

import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import RootHeader from "@/components/layout/RootHeader"
import AmirElZalam from "@/features/games/amir-el-zalam/AmirElZalam"
import { usePartyStore } from "@/store/party-store"
import { useRequirePlayers } from "@/hooks/use-require-players"

export default function AmirElZalamPage() {
  const players = usePartyStore((state) => state.players)

  const hasPlayers = useRequirePlayers(players.length, "amir-el-zalam")

  if (!hasPlayers) return null

  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <RootHeader href="/platform/games" linkText="الألعاب" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <AmirElZalam />
      </div>
    </main>
  )
}
