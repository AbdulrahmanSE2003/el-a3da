import type { Metadata } from "next"

import AboutIntro from "@/features/marketing/about/AboutIntro"
import AboutStory from "@/features/marketing/about/AboutStory"
import AboutMissionVision from "@/features/marketing/about/AboutMissionVision"
import AboutPrinciples from "@/features/marketing/about/AboutPrinciples"
import AboutStats from "@/features/marketing/about/AboutStats"
import AboutCta from "@/features/marketing/about/AboutCta"

export const metadata: Metadata = {
  title: "عن القعدة — أكثر من منصة ألعاب",
  description:
    "القعدة مساحة ترفيه اجتماعي تجمع الشلة على تجربة واحدة. اعرف قصتنا، مهمتنا، ورؤيتنا للموبايل اللي بيجمع الناس بدل ما يفرّقهم.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <AboutIntro />
      <AboutStory />
      <AboutMissionVision />
      <AboutPrinciples />
      <AboutStats />
      <AboutCta />
    </div>
  )
}
