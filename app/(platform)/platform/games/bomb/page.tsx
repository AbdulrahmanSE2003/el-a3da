import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import ScreenHeader from "@/components/layout/ScreenHeader"
import BombGame from "@/features/games/bomb/components/Bombgame"

const page = () => {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <ScreenHeader label="القنبلة" href="/platform/games" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <BombGame />
      </div>
    </main>
  )
}

export default page
