"use client"

import { Check, HeartPulse, Moon, ShieldCheck, Stethoscope } from "lucide-react"

import { healPlayer, resolveNight } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

interface DoctorPhaseProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const DoctorPhase = ({ game, onChange }: DoctorPhaseProps) => {
  const sound = useOptionalSound()

  const selectedId = game.nightActions.doctorTargetId
  const doctor = game.players.find((player) => player.role === "doctor")
  const isDoctorAlive = Boolean(doctor?.alive)

  const targets = isDoctorAlive
    ? game.players.filter((player) => player.alive)
    : []

  const selectedTarget = targets.find((player) => player.id === selectedId)

  const handleSelect = (playerId: string) => {
    sound?.play("uiClick")
    onChange(healPlayer(game, playerId))
  }

  const handleContinue = () => {
    if (!isDoctorAlive) {
      sound?.play("uiClick")
      onChange(resolveNight(game))
      return
    }

    if (!selectedId) return
    sound?.play("uiClick")
    const nextGame = healPlayer(game, selectedId)
    onChange(resolveNight(nextGame))
  }

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            NIGHT {game.night} • DOCTOR TURN
          </span>
          <span className="rounded-full border border-emerald-700/30 bg-emerald-700/10 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
            حماية الليلة
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          الدكتور {doctor?.name ? `— ${doctor.name}` : ""}
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          الدكتور يفتح عينه ويختار لاعب واحد يحميه من هجوم المافيا الليلة.
        </p>
      </div>

      {!isDoctorAlive ? (
        <div className="shadow-brutal flex items-start gap-3 rounded-xl border-2 border-ink bg-paper-warm p-5">
          <Stethoscope className="mt-0.5 size-5 shrink-0 text-copper" />
          <div>
            <p className="text-sm font-black text-ink">
              الدكتور خارج الجولة حاليًا
            </p>
            <p className="mt-1 text-xs leading-6 text-ink-soft">
              مفيش علاج الليلة، تقدر تنهي الليلة وتشوف أحداث الصبح.
            </p>
          </div>
        </div>
      ) : (
        <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-paper text-emerald-700">
              <HeartPulse className="size-5" />
            </div>

            <div>
              <h2 className="text-base font-black text-ink">مين هيتعالج؟</h2>
              <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                اختار لاعب واحد فقط — ومسموح تحمي نفسك.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {targets.map((player) => {
              const selected = selectedId === player.id
              const isSelf = player.id === doctor?.id

              return (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => handleSelect(player.id)}
                  aria-pressed={selected}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-lg border-2 px-3.5 py-3 text-right text-sm font-extrabold transition-all",
                    selected
                      ? "border-emerald-700 bg-emerald-700/12 text-emerald-900 shadow-[2px_2px_0_var(--color-ink)]"
                      : "border-ink/15 bg-paper text-ink hover:border-ink/40"
                  )}
                >
                  <span className="truncate">{player.name}</span>

                  <span className="flex shrink-0 items-center gap-1.5">
                    {isSelf && (
                      <span className="rounded bg-ink/10 px-1.5 py-0.5 text-[10px] font-bold text-ink">
                        نفسك
                      </span>
                    )}
                    {selected && <Check className="size-4 stroke-[2.5]" />}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Selected Patient Strip */}
      {isDoctorAlive && (
        <div className="flex items-center justify-between rounded-xl border border-ink/15 bg-paper-warm px-4 py-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink-soft">
            <ShieldCheck className="size-4 text-emerald-700" />
            <span>الشخص المحمي</span>
          </span>
          <span className="font-extrabold text-emerald-800">
            {selectedTarget?.name ?? "لسه متحددش"}
          </span>
        </div>
      )}

      {/* End Night Action */}
      <Button
        type="button"
        size="lg"
        onClick={handleContinue}
        disabled={isDoctorAlive && !selectedId}
        className="w-full gap-2 font-extrabold"
      >
        <Moon className="size-4" />
        <span>خلّص الليلة</span>
      </Button>
    </section>
  )
}

export default DoctorPhase
