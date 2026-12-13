import { Suspense } from "react"

import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import { Skeleton } from "@/components/ui/skeleton"
import PlayersIntro from "@/features/players/PlayersIntro"
import PlayersPageClient from "@/features/players/PlayersPageClient"

export default function PlayersPage() {
  return (
    <main className="relative min-h-dvh overflow-x-clip bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <RootHeader label="اللاعبين" subtitle="إدارة اللاعبين" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col px-5 py-4 pb-24">
        <PlayersIntro />

        <Suspense
          fallback={
            <div className="mt-5 flex flex-col gap-3" aria-hidden="true">
              <Skeleton className="h-28 w-full rounded-2xl border-2 border-ink/15" />
              <Skeleton className="h-14 w-full rounded-xl border-2 border-ink/15" />
              <Skeleton className="h-14 w-full rounded-xl border-2 border-ink/15" />
            </div>
          }
        >
          <PlayersPageClient />
        </Suspense>
      </div>

      <HomeBottomNav />
    </main>
  )
}
