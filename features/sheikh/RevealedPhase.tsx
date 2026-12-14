"use client"

import { ArrowRight, Crown, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Player } from "@/store/party-store"
import { useSound } from "@/lib/sounds"

interface RevealedPhaseProps {
  sheikh: Player
  onStartQuestions: () => void
}

export function RevealedPhase({
  sheikh,
  onStartQuestions,
}: RevealedPhaseProps) {
  const { play } = useSound()

  const handleStart = () => {
    play("uiClick")
    onStartQuestions()
  }

  return (
    <section
      dir="rtl"
      className="flex h-full w-full flex-1 flex-col justify-between"
    >
      {/* Top Decree Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36 }}
        className="flex flex-col gap-1.5"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-copper/30 bg-copper/15">
            <Sparkles className="size-3.5 text-copper" />
          </div>
          <span className="text-xs font-bold tracking-wider text-ink-soft/75 uppercase">
            الحكم صدر
          </span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">
          النهارده الحكم على...
        </h2>
      </motion.div>

      {/* Main Reveal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.42, delay: 0.09 }}
        className="my-auto py-4"
      >
        <div className="rounded-2xl border-2 border-ink bg-paper-warm p-4 shadow-lg">
          {/* Inner Framed Spotlight */}
          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border-2 border-copper/80 bg-paper px-5 py-6">
            {/* Decorative Corner Brackets */}
            <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 rounded-tl-sm border-t-2 border-l-2 border-copper/50" />
            <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 rounded-tr-sm border-t-2 border-r-2 border-copper/50" />
            <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 rounded-bl-sm border-b-2 border-l-2 border-copper/50" />
            <div className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 rounded-br-sm border-r-2 border-b-2 border-copper/50" />

            {/* Role Pill + Revealed Name */}
            <div className="flex flex-col items-center">
              <div className="mb-4 flex items-center gap-1.5 rounded-full border border-copper/35 bg-copper/12 px-3.5 py-1">
                <Crown className="size-3.5 text-copper" />
                <span className="text-xs font-bold text-copper">
                  شيخ الحارة
                </span>
              </div>

              <h1 className="px-2 text-center text-4xl leading-tight font-black break-words text-ink">
                {sheikh.name}
              </h1>
            </div>
          </div>

          {/* Caption / Context */}
          <div className="mt-4 px-2">
            <p className="text-center text-xs leading-5 font-medium text-ink-soft/75">
              اجهز عشان الشيخ هيعرفك على نفسك أو يعرّف شلِّتك عليك.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.18 }}
      >
        <Button
          variant="secondary"
          onClick={handleStart}
          size="lg"
          className="flex w-full items-center justify-center gap-2 font-extrabold"
        >
          <span>يلا نسأله</span>
          <ArrowRight className="size-5" />
        </Button>
      </motion.div>
    </section>
  )
}
