"use client"

import {
  ArrowLeft,
  Search,
  ShieldCheck,
  Skull,
  Sun,
  Trophy,
  VolumeX,
} from "lucide-react"

import { finishNightAndContinue } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

interface NightResultProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const NightResult = ({ game, onChange }: NightResultProps) => {
  const sound = useOptionalSound()

  const killedPlayer = game.players.find(
    (player) => player.id === game.lastNightKilledId
  )
  const savedPlayer = game.players.find(
    (player) => player.id === game.lastNightSavedId
  )
  const policeTarget = game.players.find(
    (player) => player.id === game.lastPoliceTargetId
  )
  const silencedPlayer = game.players.find((player) => player.silenced)

  const hasAnyEvent = Boolean(
    killedPlayer || savedPlayer || policeTarget || silencedPlayer
  )

  const handleContinue = () => {
    sound?.play("uiClick")
    onChange(finishNightAndContinue(game))
  }

  const ctaLabel = game.winner
    ? game.winner === "mafia"
      ? "المافيا كسبت — شوف النتيجة"
      : "المدينة كسبت — شوف النتيجة"
    : "يلا نبدأ المناقشة"

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Morning Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            NIGHT {game.night} • MORNING REPORT
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/30 bg-copper/10 px-2.5 py-0.5 text-[11px] font-extrabold text-copper">
            <Sun className="size-3.5" />
            <span>النهار طلع</span>
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          الصبح طلع
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          الكل يفتح عينه — ده ملخص اللي حصل في القعدة بالليل.
        </p>
      </div>

      {/* Events Summary Card */}
      <div className="shadow-brutal divide-y divide-ink/15 rounded-xl border-2 border-ink bg-paper-warm p-5">
        {!hasAnyEvent && (
          <div className="flex items-start gap-3.5 py-1">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-paper text-copper">
              <Sun className="size-5" />
            </div>
            <div>
              <p className="text-sm font-black text-ink">
                ليلة هادية في القعدة
              </p>
              <p className="mt-1 text-xs leading-6 text-ink-soft">
                مفيش إصابات أو أحداث معلنة الصبح ده.
              </p>
            </div>
          </div>
        )}

        {killedPlayer && (
          <div className="flex items-start gap-3.5 pb-4 first:pt-0 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-danger-brand/30 bg-danger-brand/10 text-danger-brand">
              <Skull className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-ink-soft">ضحية الليلة</p>
              <p className="mt-0.5 text-2xl font-black text-danger-brand">
                {killedPlayer.name}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                خرج من اللعب ولسانه مقفول باقي الجولة.
              </p>
            </div>
          </div>
        )}

        {savedPlayer && (
          <div className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-700/30 bg-emerald-700/10 text-emerald-800">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="text-sm font-black text-ink">
                {savedPlayer.name} اتنقذ الليلة
              </p>
              <p className="mt-0.5 text-xs text-ink-soft">
                تدخل الدكتور كان في وقته.
              </p>
            </div>
          </div>
        )}

        {policeTarget && (
          <div className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-copper/30 bg-copper/10 text-copper">
              <Search className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-ink-soft">تقرير التحقيق</p>
              <p
                className={cn(
                  "mt-0.5 text-sm font-black",
                  game.lastPoliceResult ? "text-danger-brand" : "text-ink"
                )}
              >
                {game.lastPoliceResult
                  ? `${policeTarget.name} طلع من المافيا!`
                  : `${policeTarget.name} مش مافيا حسب فحص الظابط.`}
              </p>
            </div>
          </div>
        )}

        {silencedPlayer && (
          <div className="flex items-start gap-3.5 pt-4 first:pt-0 last:pb-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-copper/30 bg-copper/10 text-copper">
              <VolumeX className="size-5" />
            </div>
            <div>
              <p className="text-sm font-black text-ink">
                {silencedPlayer.name} متكتم النهارده
              </p>
              <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                ممنوع يشارك بالكلام في المناقشة الحالية.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Continue CTA */}
      <Button
        type="button"
        size="lg"
        onClick={handleContinue}
        className="w-full gap-2 font-extrabold"
      >
        {game.winner ? (
          <Trophy className="size-4" />
        ) : (
          <ArrowLeft className="size-4" />
        )}
        <span>{ctaLabel}</span>
      </Button>
    </section>
  )
}

export default NightResult
