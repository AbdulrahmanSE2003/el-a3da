import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import ZadArea from "@/features/zad/ZadArea"

export default function TopicsPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper text-ink md:px-10">
      {/* Background paper texture pattern */}
      <GridPattern />
      <BackgroundAtmosphere />
      {/* Navigation & Header */}
      <RootHeader />
      {/* Zad */}
      <ZadArea />
    </main>
  )
}
