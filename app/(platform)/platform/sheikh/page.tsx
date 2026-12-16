import GridPattern from "@/components/atmosphere/GridPattern"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"

import ScreenHeader from "@/components/layout/ScreenHeader"
import SheikhSection from "@/features/sheikh/SheikhSection"
import { usePartyStore } from "@/store/party-store"

export default function SheikhPage() {
  const players = usePartyStore((state) => state.players)

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />
      <ScreenHeader label="شيخ الحارة" />

      <SheikhSection players={players} />
    </main>
  )
}
