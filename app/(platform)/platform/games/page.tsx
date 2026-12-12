import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import Header from "@/components/layout/Header"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import Games from "@/features/games/components/Games"

export default function GamesPage() {
  return (
    <main className="relative min-h-dvh overflow-x-clip bg-paper px-5 py-4 pb-24 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col">
        <Header stamp="GAMES" />

        <div className="mt-8 mb-6">
          <p className="text-xs font-bold tracking-[0.25em] text-copper">
            اختاروا لعبتكم 🎲
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
            ألعاب القعدة
          </h1>

          <p className="mt-2 text-xs leading-6 font-semibold text-ink-soft">
            كل لعبة ليها جوها وقوانينها.. اختاروا اللي يظبط مود قعدتكم الليلة!
          </p>
        </div>

        <Games />
      </div>

      <HomeBottomNav />
    </main>
  )
}
