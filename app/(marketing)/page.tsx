"use client"

import Hero from "@/features/marketing/home/Hero"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Benefits from "@/features/marketing/home/Benefits"
import Features from "@/features/marketing/home/Features"
import CTA from "@/features/marketing/home/CTA"
import Story from "@/features/marketing/home/Story"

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
    <div className="relative overflow-hidden">
      {/* HERO */}
      <Hero />

      {/* INTRO */}
      <Benefits />

      {/* SIMPLE FEATURES */}
      <Features />

      <Story />

      {/* FINAL CTA */}
      <CTA />
    </div>
  )
}

export default LandingPage
