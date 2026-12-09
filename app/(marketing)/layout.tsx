import Navbar from "@/components/layout/Navbar"
import { ReactNode } from "react"

import "./index.css"
import Footer from "@/components/layout/Footer"

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <section
      className="marketing-theme flex min-h-screen flex-col bg-background text-foreground"
      data-app="marketing"
    >
      <Navbar />
      <main className={`flex-1`}>{children}</main>
      <Footer />
    </section>
  )
}
