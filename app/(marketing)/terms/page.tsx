import type { Metadata } from "next"

import {
  LegalPage,
} from "@/features/marketing/legal/LegalPage"
import { sections } from "@/features/marketing/constants"

export const metadata: Metadata = {
  title: "شروط الاستخدام — القعدة",
  description:
    "شروط استخدام القعدة: قواعد اللعب، المحتوى، الملكية الفكرية، ومسؤولياتك كجزء من القعدة.",
  alternates: { canonical: "/terms" },
}


export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="الشروط"
      title="شروط الاستخدام"
      intro="قواعد بسيطة عشان القعدة تفضل مكان حلو للكل. اقراها مرة، وريّح بالك."
      updated="ديسمبر 2026"
      sections={sections}
    />
  )
}
