"use client"

import { useState } from "react"
import {
  AlertTriangle,
  Check,
  Gavel,
  UserX,
  Users,
  VolumeX,
} from "lucide-react"

import { eliminate } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

interface EliminationPhaseProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const EliminationPhase = ({ game, onChange }: EliminationPhaseProps) => {
  const sound = useOptionalSound()

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [confirmPending, setConfirmPending] = useState(false)

  const alivePlayers = game.players.filter((player) => player.alive)
  const selectedPlayer = alivePlayers.find((player) => player.id === selectedId)

  const handleSelect = (playerId: string) => {
    sound?.play("uiClick")
    setSelectedId(playerId)
    setConfirmPending(false)
  }

  const handleEliminate = () => {
    if (!selectedId) return
    sound?.play("uiClick")

    if (!confirmPending) {
      setConfirmPending(true)
      return
    }

    onChange(eliminate(game, selectedId))
    setSelectedId(null)
    setConfirmPending(false)
  }

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            DAY {game.night} • ELIMINATION VOTE
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper-warm px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
            <Users className="size-3.5 text-copper" />
            <span>{alivePlayers.length} مرشحين</span>
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          مين يخرج؟
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          اتفقوا في القعدة على لاعب واحد واختاروه — القرار نهائي ومفيش رجوع.
        </p>
      </div>

      {/* Candidate List */}
      <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold text-ink">
            اختر اللاعب المستبعد
          </span>
          <span className="font-mono text-[11px] text-ink-soft">
            {selectedPlayer ? "محدد" : "لم يُحدد"}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {alivePlayers.map((player) => {
            const selected = selectedId === player.id

            return (
              <button
                key={player.id}
                type="button"
                onClick={() => handleSelect(player.id)}
                aria-pressed={selected}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-right transition-all",
                  selected
                    ? "border-danger-brand bg-danger-brand/12 text-danger-brand shadow-[2px_2px_0_var(--color-ink)]"
                    : "border-ink/15 bg-paper text-ink hover:border-ink/40"
                )}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Gavel
                    className={cn(
                      "size-4 shrink-0",
                      selected ? "text-danger-brand" : "text-ink-soft"
                    )}
                  />
                  <span className="truncate text-sm font-extrabold">
                    {player.name}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-2">
                  {player.silenced && (
                    <span className="inline-flex items-center gap-1 rounded bg-copper/15 px-1.5 py-0.5 text-[10px] font-bold text-copper">
                      <VolumeX className="size-3" />
                      <span>مكتوم</span>
                    </span>
                  )}
                  {selected && <Check className="size-4 stroke-[2.5]" />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Confirmation Banner */}
      {selectedPlayer && confirmPending && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border-2 border-danger-brand bg-danger-brand/10 p-4 text-danger-brand"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <div className="text-xs leading-5">
            <p className="font-black">
              متأكد إنك عايز تخرج {selectedPlayer.name}؟
            </p>
            <p className="font-semibold opacity-90">
              اضغط على الزر تحت مرة كمان لتأكيد الإخراج النهائي.
            </p>
          </div>
        </div>
      )}

      {/* Primary Action */}
      <Button
        type="button"
        variant="destructive"
        size="lg"
        onClick={handleEliminate}
        disabled={!selectedId}
        className="w-full gap-2 font-extrabold"
      >
        <UserX className="size-4" />
        <span>
          {!selectedPlayer
            ? "اختار لاعب الأول"
            : confirmPending
              ? `تأكيد إخراج ${selectedPlayer.name}`
              : `إخراج ${selectedPlayer.name}`}
        </span>
      </Button>
    </section>
  )
}

export default EliminationPhase
