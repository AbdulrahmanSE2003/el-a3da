import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import Header from "@/components/layout/Header"
import TopicsArea from "@/features/topics/TopicsArea"

export default function TopicsPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper text-ink md:px-10">
      {/* Background paper texture pattern */}
      <GridPattern />
      <BackgroundAtmosphere />
      {/* Navigation & Header */}
      <Header />
      {/* Topics */}
      <TopicsArea />
    </main>
  )
}
