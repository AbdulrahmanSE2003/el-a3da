"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Minus,
  PencilLine,
  Play,
  Plus,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react"

import { usePartyStore } from "@/store/party-store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import GameGuideModal from "./GameGuideModal"

const SCORE_PRESETS = [5, 10, 15, 20]
const MIN_WINNING_SCORE = 1
const MAX_WINNING_SCORE = 999
const MIN_PLAYERS = 2

const clampScore = (value: number) => {
  if (!Number.isFinite(value) || value < MIN_WINNING_SCORE) {
    return MIN_WINNING_SCORE
  }
  return Math.min(MAX_WINNING_SCORE, Math.round(value))
}

const CasinoSetup = ({
  onStart,
  ready,
}: {
  onStart: (winningScore: number) => void
  ready: boolean
}) => {
  const { players } = usePartyStore()
  const sound = useOptionalSound()

  const [winningScore, setWinningScore] = useState<number>(10)
  const [rawInput, setRawInput] = useState<string>("10")

  const hasEnoughPlayers = players.length >= MIN_PLAYERS
  const canStart =
    ready && hasEnoughPlayers && winningScore >= MIN_WINNING_SCORE

  const updateScore = (nextValue: number) => {
    const clamped = clampScore(nextValue)
    setWinningScore(clamped)
    setRawInput(String(clamped))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextRaw = e.target.value
    setRawInput(nextRaw)

    if (nextRaw.trim() === "") return
    const parsed = Number(nextRaw)
    if (!Number.isNaN(parsed)) {
      setWinningScore(clampScore(parsed))
    }
  }

  const handleInputBlur = () => {
    updateScore(winningScore)
  }

  const handleStart = () => {
    if (!canStart) return
    sound?.play("uiClick")
    onStart(clampScore(winningScore))
  }

  const statusHint = useMemo(() => {
    if (!hasEnoughPlayers) {
      return `محتاجين ${MIN_PLAYERS} لاعبين على الأقل عشان نبدأ الكافيه.`
    }
    if (!ready) {
      return "استنى لحظة لحد ما تجهيز الجولة يكتمل."
    }
    return `أول لاعب يوصل لـ ${winningScore} نقط هيكسب الجولة.`
  }, [hasEnoughPlayers, ready, winningScore])

  return (
    <section className="flex h-full w-full flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div className="border-b border-ink/10 pb-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
              CASINO
            </span>
            <GameGuideModal />
          </div>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
            كافيه الألعاب
          </h1>

          <p className="mt-1.5 text-sm leading-6 text-ink-soft">
            ظبط الفورة وراجع الشلّة، وبعدين ابدأ اللعب فوراً.
          </p>
        </div>

        {/* Winning Score Card */}
        <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
          <div className="flex flex-col items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-lg border border-ink/15 bg-paper text-copper">
                <Trophy className="size-5" />
              </div>
              <div>
                <label
                  htmlFor="winning-score-input"
                  className="block text-base font-black text-ink"
                >
                  الفورة من كام؟
                </label>
                <p className="text-xs text-ink-soft">
                  الهدف المطلوب لحسم الجولة
                </p>
              </div>
            </div>

            {/* Stepper Controls */}
            <div className="flex w-full items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9"
                aria-label="تقليل الفورة"
                disabled={winningScore <= MIN_WINNING_SCORE}
                onClick={() => {
                  sound?.play("uiClick")
                  updateScore(winningScore - 1)
                }}
              >
                <Minus className="size-4" />
              </Button>

              <Input
                id="winning-score-input"
                type="number"
                inputMode="numeric"
                min={MIN_WINNING_SCORE}
                max={MAX_WINNING_SCORE}
                value={rawInput}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                className="h-9 w-20 text-center font-mono text-base font-black tabular-nums"
              />

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9"
                aria-label="زيادة الفورة"
                disabled={winningScore >= MAX_WINNING_SCORE}
                onClick={() => {
                  sound?.play("uiClick")
                  updateScore(winningScore + 1)
                }}
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          {/* Quick Score Presets */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-start gap-1 text-xs font-bold text-ink-soft">
              <Sparkles className="size-3.5 text-copper" />
              <span>اختيارات سريعة:</span>
            </span>
            <div className={`flex flex-wrap gap-2`}>
              {SCORE_PRESETS.map((preset) => {
                const active = winningScore === preset
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      sound?.play("uiClick")
                      updateScore(preset)
                    }}
                    aria-pressed={active}
                    className={cn(
                      "cursor-pointer rounded-md border px-3 py-1 font-mono text-xs font-extrabold transition-all",
                      active
                        ? "border-ink bg-ink text-paper shadow-[2px_2px_0_var(--color-copper)]"
                        : "border-ink/15 bg-paper text-ink hover:border-ink/40"
                    )}
                  >
                    {preset} نقط
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Players Roster Card */}
        <div className="shadow-brutal space-y-4 rounded-xl border-2 border-ink bg-paper-warm p-4">
          <div className="gap- flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-lg border border-ink/15 bg-paper text-copper">
                <Users className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-ink">اللاعبين</h2>
                <p className="font-mono text-xs text-ink-soft">
                  {players.length} لاعبين في القعدة
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              asChild
              className="gap-1.5 font-bold"
              onClick={() => sound?.play("uiClick")}
            >
              <Link href="/platform/players?redirect=/platform/games/casino">
                <PencilLine className="size-3.5" />
                <span>عدل الشلّة</span>
              </Link>
            </Button>
          </div>

          {players.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {players.map((player, index) => (
                <Badge
                  key={player.id ?? `${player.name}-${index}`}
                  variant={index % 2 === 0 ? "secondary" : "outline"}
                  className="rounded-lg border-ink/20 px-3 py-1.5 text-xs font-extrabold"
                >
                  {player.name}
                </Badge>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-ink/25 bg-paper p-4 text-center">
              <p className="text-sm font-bold text-ink">مفيش لاعبين متسجلين</p>
              <p className="mt-1 text-xs text-ink-soft">
                اضغط على &quot;عدل الشلّة&quot; لإضافة اللاعبين قبل البدء.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Start Bar */}
      <div className="flex flex-col gap-2.5 pt-2">
        <p className="text-center text-xs font-semibold text-ink-soft">
          {statusHint}
        </p>

        <Button
          type="button"
          size="lg"
          onClick={handleStart}
          disabled={!canStart}
          className="w-full gap-2 font-extrabold"
        >
          <Play className="size-4 fill-current" />
          <span>يلا بينا</span>
          <ArrowLeft className="size-4" />
        </Button>
      </div>
    </section>
  )
}

export default CasinoSetup
