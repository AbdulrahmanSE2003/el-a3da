"use client"

import Hero from "@/features/marketing/home/Hero"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Benefits from "@/components/layout/Benefits"
import Features from "@/components/layout/Features"
import CTA from "@/components/layout/CTA"
import Story from "@/components/layout/Story"

const LandingPage = () => {
  const router = useRouter()
  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator &&
        (navigator as Navigator & { standalone?: boolean }).standalone === true)

    if (isStandalone) {
      router.replace("/platform")
    }
  }, [router])

  return (
    <main className="min-h-screen bg-paper pt-16 text-ink">
      {/* HERO */}
      <Hero />

      {/* INTRO */}
      <Benefits />

      {/* SIMPLE FEATURES */}
      <Features />

      <Story />

      {/* FINAL CTA */}
      <CTA />
    </main>
  )
}

export default LandingPage
