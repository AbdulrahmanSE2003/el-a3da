import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import Header from "@/components/layout/Header"
import ChallengesSection from "@/features/challenges/ChallengesSection"

export default function ChallengesPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper px-6 py-3 text-ink md:px-10">
      {/* Background Elements */}
      <GridPattern />
      <BackgroundAtmosphere />

      {/* Navigation & Header */}
      <Header stamp="CHALLENGES" />

      {/* Main Experience Section */}
      <ChallengesSection />
    </main>
  )
}
