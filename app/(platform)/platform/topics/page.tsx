import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import RootHeader from "@/components/layout/RootHeader"
import TopicsArea from "@/features/topics/TopicsArea"

export default function TopicsPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper text-ink md:px-10">
      {/* Background paper texture pattern */}
      <GridPattern />
      <BackgroundAtmosphere />
      {/* Navigation & Header */}
      <RootHeader />
      {/* Topics */}
      <TopicsArea />
    </main>
  )
}
