"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowRight, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"

interface ExplosionProps {
  onRestart?: () => void
}

const Explosion = ({ onRestart }: ExplosionProps) => {
  const sound = useOptionalSound()

  useEffect(() => {
    sound?.play("bombExplosion")
  }, [sound])

  const handleRestart = () => {
    sound?.play("uiClick")
    onRestart?.()
  }

  return (
    <section className="flex w-full flex-col items-center justify-center gap-6 py-4 text-center">
      {/* Explosion Visual */}
      <div className="shadow-brutal relative flex size-28 items-center justify-center rounded-full border-2 border-ink bg-danger-brand/15">
        <span className="text-6xl select-none" aria-hidden="true">
          💥
        </span>
      </div>

      {/* Result Card */}
      <div className="shadow-brutal flex w-full flex-col items-center gap-2.5 rounded-2xl border-2 border-ink bg-paper-warm p-6">
        <span className="font-mono text-[10px] font-black tracking-[0.25em] text-danger-brand">
          BOOM! • ROUND OVER
        </span>

        <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">
          القنبلة انفجرت!
        </h1>

        <p className="max-w-xs text-sm leading-relaxed font-semibold text-ink-soft">
          اللي الموبايل في إيده دلوقتي هو الخسران!
        </p>
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col gap-2.5">
        {onRestart && (
          <Button
            type="button"
            size="lg"
            onClick={handleRestart}
            className="w-full gap-2 font-extrabold"
          >
            <RotateCcw className="size-4" />
            <span>العب جولة جديدة</span>
          </Button>
        )}

        <Button
          type="button"
          variant="outline"
          size="lg"
          asChild
          className="w-full gap-2 font-bold"
          onClick={() => sound?.play("uiClick")}
        >
          <Link href="/games">
            <ArrowRight className="size- 4" />
            <span>شوف لعبة تانية</span>
          </Link>
        </Button>
      </div>
    </section>
  )
}

export default Explosion
