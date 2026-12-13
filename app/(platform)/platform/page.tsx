import GridPattern from "@/components/atmosphere/GridPattern"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import RootHeader from "@/components/layout/RootHeader"
import { HomeGreeting } from "@/features/home/components/HomeGreetings"
import { QuickSessionCard } from "@/features/home/components/QuickSessionCard"
import { QuickTopicsCarousel } from "@/features/home/components/QuickTopicsCarousel"
import { FeaturedGamesSection } from "@/features/home/components/FeaturedGamesSection"

const page = () => {
  // NOTE Remove when auth finished
  return (
    <main className="relative overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />
      <RootHeader />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-7 px-3.5 pb-24">
        <HomeGreeting />
        <QuickSessionCard />
        <QuickTopicsCarousel />
        <FeaturedGamesSection />

        <HomeBottomNav />
      </div>
    </main>
  )
}

export default page
