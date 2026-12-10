import { useEffect, useState } from "react"
import { Mic2, Timer, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PartyPlayer } from "@/store/party-store"

interface ActivePresentationPhaseProps {
  player: PartyPlayer
  text: string
  duration?: number
  onFinish: () => void
}

const WAVE_BARS = [
  0.35, 0.6, 0.85, 0.5, 0.95, 0.7, 1, 0.65, 0.9, 0.45, 0.8, 0.55, 0.4,
]

interface WaveBarProps {
  baseScale: number
  index: number
  isUrgent: boolean
  isActive: boolean
}

function WaveBar({ baseScale, index, isUrgent, isActive }: WaveBarProps) {
  const duration = isUrgent ? 260 : 480 + (index % 4) * 90
  const peak = Math.min(1, baseScale + (isUrgent ? 0.25 : 0.15))
  const trough = Math.max(0.2, baseScale * 0.35)

  return (
    <div
      className={cn(
        "h-16 w-2 rounded-full transition-transform duration-300",
        isUrgent ? "bg-destructive" : "bg-copper",
        isActive && "animate-wave"
      )}
      style={
        {
          "--wave-peak": peak,
          "--wave-trough": trough,
          "--wave-duration": `${duration}ms`,
          transform: isActive ? undefined : "scaleY(0.2)",
        } as React.CSSProperties
      }
    />
  )
}

export function ActivePresentationPhase({
  player,
  text,
  duration = 60,
  onFinish,
}: ActivePresentationPhaseProps) {
  const [time, setTime] = useState(duration)

  useEffect(() => {
    if (time <= 0) {
      onFinish()
      return
    }

    const interval = setInterval(
      () => setTime((prev) => Math.max(0, prev - 1)),
      1000
    )
    return () => clearInterval(interval)
  }, [time, onFinish])

  const minutes = Math.floor(time / 60)
  const seconds = time % 60
  const progress = Math.max(0, Math.min(1, time / duration))
  const isUrgent = time > 0 && time <= 10

  return (
    <div className="flex flex-1 flex-col px-6 pt-8 pb-8">
      {/* Header */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-copper/10">
          <Mic2 size={25} className="text-copper" />
        </div>

        <p className="mt-4 text-xs font-bold text-ink-soft/60">المايك مع</p>

        <h2 className="mt-1 text-2xl font-black text-ink">{player.name}</h2>
      </div>

      {/* Waveform Timer */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="flex w-full flex-col items-center rounded-3xl border-2 border-copper/25 bg-paper-warm px-5 py-7">
          <div className="flex items-center gap-1.5">
            <Timer
              size={18}
              className={isUrgent ? "text-destructive" : "text-copper"}
            />
            <span className="text-xs font-bold text-ink-soft/60">
              الوقت المتبقي
            </span>
          </div>

          <p
            dir="ltr"
            className={cn(
              "mt-2 text-6xl font-black tabular-nums",
              isUrgent ? "text-destructive" : "text-ink"
            )}
          >
            {`${minutes}:${String(seconds).padStart(2, "0")}`}
          </p>

          {/* Animated Wave Bars */}
          <div className="mt-6 flex h-16 w-full items-center justify-center gap-2">
            {WAVE_BARS.map((baseScale, index) => (
              <WaveBar
                key={index}
                index={index}
                baseScale={baseScale}
                isUrgent={isUrgent}
                isActive={time > 0}
              />
            ))}
          </div>

          {/* Remaining Time Bar */}
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-1000 ease-linear",
                isUrgent ? "bg-destructive" : "bg-copper"
              )}
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mission reminder */}
      <div className="rounded bg-ink p-5">
        <p className="text-xs font-bold text-paper-warm/50">مهمتك</p>

        <p className="mt-3 text-xl leading-8 font-extrabold text-paper-warm">
          {text}
        </p>
      </div>

      {/* Audience */}
      <div className="mt-5 flex items-center justify-center gap-2">
        <Users size={17} className="text-ink-soft/60" />
        <span className="text-xs font-bold text-ink-soft/60">
          الجمهور مستني يسمع حجتك!
        </span>
      </div>

      {/* Finish */}
      <Button
        variant="secondary"
        size="lg"
        onClick={onFinish}
        className="mt-5 w-full"
      >
        <span className="font-extrabold">خلصت العرض</span>
      </Button>
    </div>
  )
}
