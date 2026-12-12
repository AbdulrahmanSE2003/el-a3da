"use client"

import { Crown, RotateCcw, Trophy } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { CasinoGame } from "@/games/casino/types"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

const CasinoResult = ({
  game,
  onRestart,
}: {
  game: CasinoGame
  onRestart: () => void
}) => {
  const sound = useOptionalSound()

  const sortedPlayers = [...game.players].sort((a, b) => b.score - a.score)
  const topScore = sortedPlayers[0]?.score ?? 0
  const topPlayers =
    sortedPlayers.length > 0
      ? sortedPlayers.filter((player) => player.score === topScore)
      : []

  const winner = game.winner ?? (topPlayers.length === 1 ? topPlayers[0] : null)
  const isTieAtTop = !game.winner && topPlayers.length > 1

  const handleRestart = () => {
    sound?.play("uiClick")
    onRestart()
  }

  return (
    <section className="flex h-full w-full flex-col gap-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col items-center gap-3 border-b border-ink/10 pb-5 text-center">
        <h1 className="text-4xl font-black tracking-tight text-ink">
          خلصت القعدة!
        </h1>

        <p className="text-sm font-semibold text-ink-soft">
          {isTieAtTop
            ? "تعادل على القمة في نهاية الجولات!"
            : "والملك اتحدد في الكافيه"}
        </p>
      </div>

      {/* Winner / Tie Banner */}
      {winner && (
        <div className="shadow-brutal flex flex-col items-center gap-2 rounded-xl border-2 border-ink bg-paper-warm p-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/40 bg-copper/15 px-3 py-1 text-xs font-extrabold text-copper">
            <Crown className="size-3.5" />
            <span>بطل القعدة</span>
          </span>

          <h2 className="mt-1 text-3xl font-black tracking-tight text-ink">
            {winner.name}
          </h2>

          <p className="font-mono text-xl font-black text-copper tabular-nums">
            {winner.score} نقطة
          </p>
        </div>
      )}

      {/* Leaderboard */}
      <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-black text-ink">النتيجة النهائية</h2>
          <span className="font-mono text-[11px] font-bold text-ink-soft">
            {sortedPlayers.length} لاعبين
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {sortedPlayers.map((player, index) => {
            const isTop = player.score === topScore && topScore > 0

            return (
              <div
                key={player.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 transition-colors",
                  isTop
                    ? "border-copper bg-copper/10 shadow-[2px_2px_0_var(--color-ink)]"
                    : "border-ink/15 bg-paper"
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-black tabular-nums",
                      isTop
                        ? "border-copper bg-copper/20 text-copper"
                        : "border-ink/15 bg-paper-warm text-ink"
                    )}
                  >
                    {index + 1}
                  </span>

                  <span className="truncate text-sm font-extrabold text-ink">
                    {player.name}
                  </span>
                </div>

                <span className="shrink-0 font-mono text-base font-black text-copper tabular-nums">
                  {player.score}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Restart Action */}
      <div className="mt-auto pt-2">
        <Button
          type="button"
          size="lg"
          onClick={handleRestart}
          variant="secondary"
          className="w-full gap-2 font-extrabold"
        >
          <RotateCcw className="size-4" />
          <span>قعدة جديدة</span>
        </Button>
      </div>
    </section>
  )
}

export default CasinoResult
