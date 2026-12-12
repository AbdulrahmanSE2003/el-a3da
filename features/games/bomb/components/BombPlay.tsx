"use client"

import { useEffect, useState } from "react"
import { Flame } from "lucide-react"

import { bombCategories } from "@/games/bomb/constants"
import type { BombGameState } from "@/games/bomb/types"
import { cn } from "@/lib/utils"

interface BombPlayProps {
  game: BombGameState
  onFinish: () => void
  onTimer: (secondsRemaining: number) => void
  onTimerStop: () => void
}

interface BombPlaySessionProps extends BombPlayProps {
  initialTime: number
}

const BombPlaySession = ({
  game,
  initialTime,
  onFinish,
  onTimer,
  onTimerStop,
}: BombPlaySessionProps) => {
  const category = bombCategories[game.category]
  const [time, setTime] = useState(initialTime)

  useEffect(() => {
    onTimer(time)

    if (time <= 0) {
      onFinish()
    }
  }, [onFinish, onTimer, time])

  useEffect(() => {
    if (time <= 0) return

    const interval = window.setInterval(() => {
      setTime((previousTime) => Math.max(0, previousTime - 1))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [time])

  useEffect(() => {
    return () => onTimerStop()
  }, [onTimerStop])

  const isDangerZone =
    initialTime > 0 && time <= Math.max(3, Math.ceil(initialTime * 0.25))

  return (
    <section className="flex w-full flex-col gap-4">
      {/* Bomb Timer Visual */}
      <div className="flex flex-col items-center justify-center px-4 py-4">
        <div
          className={cn(
            "relative flex size-24 items-center justify-center rounded-full border-2 transition-all duration-200",
            isDangerZone
              ? "shadow-brutal scale-105 border-danger-brand bg-danger-brand/15"
              : "shadow-brutal border-ink bg-paper-warm"
          )}
        >
          <span
            className={cn(
              "text-6xl select-none",
              isDangerZone ? "animate-bounce" : "animate-pulse"
            )}
            aria-hidden="true"
          >
            💣
          </span>
        </div>

        <p
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold",
            isDangerZone ? "text-danger-brand" : "text-ink"
          )}
        >
          {isDangerZone && <Flame className="size-3.5" />}
          <span>
            {isDangerZone
              ? "الوقت بيخلص! سلّم الموبايل فوراً!"
              : "القنبلة معاك؟ جاوب بسرعة!"}
          </span>
        </p>
      </div>

      {/* Question Card */}
      <div className="shadow-brutal flex flex-col gap-5 rounded-2xl border-2 border-ink bg-paper-warm p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-ink-soft">
              سؤال القعدة
            </span>
            {game.question.id && (
              <span className="font-mono text-[10px] font-bold text-ink-soft/60">
                #{game.question.id}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-3 py-1.5 text-xs font-black text-ink">
            <span aria-hidden="true">{category.emoji}</span>
            <span>{category.name}</span>
          </span>
        </div>

        <div className="h-0.5 bg-ink/10" />

        <p className="text-center text-2xl leading-relaxed font-black text-ink sm:text-3xl md:text-4xl">
          {game.question.text}
        </p>

        <p className="text-center text-xs font-semibold text-ink-soft">
          جاوب بسرعة وسلّم الموبايل للي بعدك!
        </p>
      </div>
    </section>
  )
}

const BombPlay = ({ game, ...rest }: BombPlayProps) => {
  const sessionKey = `${game.question.id ?? game.question.text}-${game.timer}`

  return (
    <BombPlaySession
      key={sessionKey}
      game={game}
      initialTime={game.timer}
      {...rest}
    />
  )
}

export default BombPlay
