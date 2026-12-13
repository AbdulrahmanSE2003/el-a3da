import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import Games from "@/features/games/components/Games"

export default function GamesPage() {
  return (
    <main className="relative min-h-dvh overflow-x-clip bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <RootHeader label="الألعاب" subtitle="مكتبة القعدة" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col px-5 pt-5 pb-24">
        <Games />
      </div>

      <HomeBottomNav />
    </main>
  )
}
