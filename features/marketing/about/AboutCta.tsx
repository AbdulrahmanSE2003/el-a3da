"use client"

import { Coffee, Dices } from "lucide-react"

import { DarkCta } from "../shared/DarkCta"
import { RingStack } from "../shared/Decor"

function CoffeeArt() {
  return (
    <div className="relative flex size-56 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-theme/35 via-copper/15 to-transparent blur-xl" />
      <RingStack className="opacity-60" />
      <Coffee
        className="relative size-24 text-accent-theme drop-shadow-[0_10px_20px_rgba(242,169,29,0.35)]"
        strokeWidth={1.3}
      />
      <span className="absolute -top-2 right-6 flex size-11 rotate-12 items-center justify-center rounded-2xl border border-copper/30 bg-paper text-copper dark:bg-secondary shadow-lg">
        <Dices className="size-5" strokeWidth={1.8} />
      </span>
    </div>
  )
}

export default function AboutCta() {
  return (
    <DarkCta
      eyebrow="يلا نكمل القعدة مع بعض!"
      title="قعدتك الجاية تبدأ من هنا."
      description="افتح القعدة، اختار لعبتك، وسيب الباقي على الشلة. مفيش تسجيل ومفيش تعقيد."
      primary={{ href: "/platform", label: "ابدأ القعدة" }}
      secondary={{ href: "/download", label: "حمّل التطبيق" }}
      art={<CoffeeArt />}
    />
  )
}
