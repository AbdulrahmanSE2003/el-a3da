import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { MotionRoot } from "@/features/marketing/shared/MotionRoot"
import { MarketingLenis } from "@/features/marketing/shared/MarketingLenis"
import { ReactNode } from "react"

import "./index.css"

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <section
      className="marketing-theme flex min-h-screen flex-col bg-background text-foreground"
      data-app="marketing"
    >
      <MotionRoot>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MarketingLenis />
      </MotionRoot>
    </section>
  )
}
