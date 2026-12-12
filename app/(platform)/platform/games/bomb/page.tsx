import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import Header from "@/components/layout/Header"
import BombGame from "@/features/games/bomb/components/Bombgame"

const page = () => {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <Header href="/platform/games" linkText="الألعاب" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6">
        <BombGame />
      </div>
    </main>
  )
}

export default page
