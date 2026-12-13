
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import ScreenHeader from "@/components/layout/ScreenHeader"
import TopicsArea from "@/features/topics/TopicsArea"

export default function TopicsPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-paper text-ink md:px-10">
      {/* Background paper texture pattern */}
      <GridPattern />
      <BackgroundAtmosphere />
      {/* Navigation & Header */}
      <ScreenHeader label="مواضيع" />
      {/* Topics */}
      <TopicsArea />
    </main>
  )
}
