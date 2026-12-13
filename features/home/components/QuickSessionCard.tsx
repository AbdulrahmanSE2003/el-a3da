"use client"

import { Play, Zap } from "lucide-react"
import Link from "next/link"

import { useSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import Image from "next/image"

import cardSrc from "@/public/images/cards/games/quick-session.png"

interface QuickSessionCardProps {
  className?: string
}

export function QuickSessionCard({ className }: QuickSessionCardProps) {
  const sound = useSound()

  const handlePress = () => {
    sound?.play("uiClick")
  }

  return (
    <article
      dir="rtl"
      className={cn(
        "overflow-hidden rounded-3xl border border-ink/15 bg-card text-card-foreground shadow-sm",
        className
      )}
    >
      {/* Top Illustration Area */}
      <div className="relative h-40 w-full bg-paper-warm">
        <Image
          src={cardSrc}
          alt="جلسة ألعاب بين الأصدقاء"
          className="size-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-2 h-16 bg-linear-to-t from-card/75 to-transparent"
        />

        {/* Instant Start Pill */}
        <div className="absolute inset-s-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-accent-theme px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs">
          <Zap className="size-3.5 fill-primary-foreground" />
          <span>بدء فوري</span>
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="space-y-4 p-3">
        <div className="space-y-1.5 text-start">
          <h3 className="text-xl font-black tracking-tight text-card-foreground">
            ابدأ قعدة جديدة الآن
          </h3>
          <p className="max-w-sm text-xs leading-6 font-medium text-ink-soft">
            ابدأ قعدة جديدة أو اختر لعبتكم المفضلة.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <Link
            href={"/platform/games"}
            onClick={handlePress}
            className="inline-flex items-center gap-2 rounded-full bg-accent-theme px-5 py-2.5 text-xs font-black text-primary-foreground transition-transform hover:bg-copper focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none active:scale-[0.98]"
          >
            <Play className="size-3.5 fill-primary-foreground" />
            <span>ابدأ اللعب</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
