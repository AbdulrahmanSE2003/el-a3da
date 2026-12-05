import Navbar from "@/components/layout/Navbar"
import { ReactNode } from "react"

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <section
      className="marketing-theme min-h-screen bg-background text-foreground"
      data-accent-theme="marketing"
    >
      <Navbar />
      {children}
    </section>
  )
}
