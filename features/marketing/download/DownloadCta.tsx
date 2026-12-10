"use client"

import { Dices, Gamepad2 } from "lucide-react"

import { DarkCta } from "../shared/DarkCta"
import { RingStack } from "../shared/Decor"

function GamepadArt() {
  return (
    <div className="relative flex size-56 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-theme/35 via-copper/15 to-transparent blur-xl" />
      <RingStack className="opacity-60" />
      <Gamepad2
        className="relative size-28 text-accent-theme drop-shadow-[0_10px_22px_rgba(242,169,29,0.35)]"
        strokeWidth={1.3}
      />
      <span className="absolute -bottom-1 left-4 flex size-12 -rotate-12 items-center justify-center rounded-2xl border border-copper/30 bg-paper text-copper dark:bg-secondary shadow-lg">
        <Dices className="size-6" strokeWidth={1.8} />
      </span>
    </div>
  )
}

export default function DownloadCta() {
  return (
    <DarkCta
      eyebrow="جاهز تبدأ القعدة؟"
      title="حمّل القعدة الآن واستمتع بتجربة مختلفة!"
      description="زرار واحد وتبدأ اللعب. مفيش تحميل، مفيش تسجيل، ومفيش انتظار."
      primary={{ href: "/platform", label: "ابدأ القعدة" }}
      secondary={{ href: "/about", label: "اعرف القعدة" }}
      art={<GamepadArt />}
    />
  )
}
