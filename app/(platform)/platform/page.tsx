import GridPattern from "@/components/atmosphere/GridPattern"
import { ActivityCard } from "@/components/layout/ActivityCard"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import { activities } from "@/lib/constants"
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

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-7 px-5 pb-24">
        <HomeGreeting />
        <QuickSessionCard />
        <QuickTopicsCarousel />
        <FeaturedGamesSection />

        {/* <ActivityCard item={activities[0]} />
        <section className="mt-4 grid grid-cols-2 gap-3">
          {activities.slice(1).map((item) => (
            <ActivityCard
              item={item}
              key={item.number}
              className={item?.className ?? ""}
            />
          ))}
        </section> */}
        <HomeBottomNav />
      </div>
    </main>
  )
}

export default page
