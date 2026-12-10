import type { Metadata } from "next"

import DownloadHero from "@/features/marketing/download/DownloadHero"
import AppFeatures from "@/features/marketing/download/AppFeatures"
import InstallSection from "@/features/marketing/download/InstallSection"
import DownloadFaq from "@/features/marketing/download/DownloadFaq"
import DownloadCta from "@/features/marketing/download/DownloadCta"

export const metadata: Metadata = {
  title: "تحميل القعدة — تطبيق الأندرويد",
  description:
    "نزّل تطبيق القعدة للأندرويد مباشرة، والعب الألعاب المدعومة من غير إنترنت. أو جرّب القعدة على الويب من غير تحميل.",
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
