import type { Metadata } from "next"

import ChangelogHero from "@/features/marketing/changelog/ChangelogHero"
import ChangelogContent from "@/features/marketing/changelog/ChangelogContent"
import SubscribeCard from "@/features/marketing/changelog/SubscribeCard"

export const metadata: Metadata = {
  title: "التحديثات — كل جديد في القعدة",
  description:
    "سجل تحديثات القعدة: ألعاب جديدة، مؤثرات صوتية، ثيمات، وتفاصيل صغيرة بتخلي القعدة أحلى.",
  alternates: { canonical: "/changelog" },
}

export default function ChangelogPage() {
  return (
    <div className="relative overflow-hidden">
      <ChangelogHero />
      <ChangelogContent />
      <SubscribeCard />
    </div>
  )
}
