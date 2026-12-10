import type { Metadata } from "next"

import DownloadHero from "@/features/marketing/download/DownloadHero"
import AppFeatures from "@/features/marketing/download/AppFeatures"
import InstallSection from "@/features/marketing/download/InstallSection"
import DownloadFaq from "@/features/marketing/download/DownloadFaq"
import DownloadCta from "@/features/marketing/download/DownloadCta"

export const metadata: Metadata = {
  title: "تحميل القعدة — القعدة معاك في أي مكان",
  description:
    "حمّل القعدة واستمتع بتجربة ألعاب وتحديات سريعة. متاحة على المتصفح، وبتتثبت على iPhone و Android في ثانية.",
  alternates: { canonical: "/download" },
}

export default function DownloadPage() {
  return (
    <div className="relative overflow-hidden">
      <DownloadHero />
      <AppFeatures />
      <InstallSection />
      <DownloadFaq />
      <DownloadCta />
    </div>
  )
}
