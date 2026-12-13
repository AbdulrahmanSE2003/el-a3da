import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import RootHeader from "@/components/layout/RootHeader"
import ChallengesSection from "@/features/challenges/ChallengesSection"
import ScreenHeader from "@/components/layout/ScreenHeader"

export default function ChallengesPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper text-ink md:px-10">
      {/* Background Elements */}
      <GridPattern />
      <BackgroundAtmosphere />

      {/* Navigation & Header */}
      {/* <RootHeader /> */}
      <ScreenHeader label="تحديات" />

      {/* Main Experience Section */}
      <ChallengesSection />
    </main>
  )
}
