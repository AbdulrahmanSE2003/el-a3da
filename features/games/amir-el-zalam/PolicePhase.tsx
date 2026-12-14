  "use client"

  import { ArrowLeft, Check, Search, Shield, ShieldAlert } from "lucide-react"

  import { investigatePlayer, startDoctorPhase } from "@/games/amir-el-zalam"
  import type { AmirGameState } from "@/games/amir-el-zalam/types"
  import { Button } from "@/components/ui/button"
  import { useOptionalSound } from "@/lib/sounds"
  import { cn } from "@/lib/utils"

  interface PolicePhaseProps {
    game: AmirGameState
    onChange: (game: AmirGameState) => void
  }

  const PolicePhase = ({ game, onChange }: PolicePhaseProps) => {
    const sound = useOptionalSound()

    const selectedId = game.nightActions.policeTargetId
    const police = game.players.find((player) => player.role === "police")
    const isPoliceAlive = Boolean(police?.alive)

    const targets = isPoliceAlive
      ? game.players.filter((player) => player.alive && player.id !== police?.id)
      : []

    const selectedTarget = targets.find((player) => player.id === selectedId)

    const handleSelect = (playerId: string) => {
      sound?.play("uiClick")
      onChange(investigatePlayer(game, playerId))
    }

    const handleInvestigate = () => {
      if (!isPoliceAlive) {
        sound?.play("uiClick")
        onChange(startDoctorPhase(game))
        return
      }

      if (!selectedId) return
      sound?.play("uiClick")
      const nextGame = investigatePlayer(game, selectedId)
      onChange(startDoctorPhase(nextGame))
    }

    return (
      <section className="flex w-full flex-col gap-5">
        {/* Header */}
        <div className="border-b border-ink/10 pb-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
              NIGHT {game.night} • POLICE TURN
            </span>
            <span className="rounded-full border border-copper/30 bg-copper/10 px-2.5 py-0.5 text-[11px] font-extrabold text-copper">
              تحقيق سري
            </span>
          </div>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
            الظابط {police?.name ? `— ${police.name}` : ""}
          </h1>

          <p className="mt-1.5 text-sm leading-6 text-ink-soft">
            الظابط يفتح عينه ويختار لاعب واحد يفحصه. النتيجة بتبان الصبح أو وقت
            النقاش.
          </p>
        </div>

        {!isPoliceAlive ? (
          <div className="shadow-brutal flex items-start gap-3 rounded-xl border-2 border-ink bg-paper-warm p-5">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-copper" />
            <div>
              <p className="text-sm font-black text-ink">
                الظابط خارج الجولة حاليًا
              </p>
              <p className="mt-1 text-xs leading-6 text-ink-soft">
                مفيش تحقيق الليلة، تقدر تكمل على طول لدور الدكتور.
              </p>
            </div>
          </div>
        ) : (
          <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-paper text-copper">
                <Search className="size-5" />
              </div>

              <div>
                <h2 className="text-base font-black text-ink">مين تشك فيه؟</h2>
                <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                  اختار لاعب واحد على الأحياء عشان تعرف موقفه.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {targets.map((player) => {
                const selected = selectedId === player.id

                return (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => handleSelect(player.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-2 rounded-lg border-2 px-3.5 py-3 text-right text-sm font-extrabold transition-all",
                      selected
                        ? "border-copper bg-copper/15 text-copper shadow-[2px_2px_0_var(--color-ink)]"
                        : "border-ink/15 bg-paper text-ink hover:border-ink/40"
                    )}
                  >
                    <span className="truncate">{player.name}</span>
                    {selected && (
                      <Check className="size-4 shrink-0 stroke-[2.5]" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Selected Suspect Strip */}
        {isPoliceAlive && (
          <div className="flex items-center justify-between rounded-xl border border-ink/15 bg-paper-warm px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink-soft">
              <Shield className="size-4 text-copper" />
              <span>المشتبه به</span>
            </span>
            <span className="font-extrabold text-copper">
              {selectedTarget?.name ?? "لسه متحددش"}
            </span>
          </div>
        )}

        {/* Next Phase Action */}
        <Button
          type="button"
          size="lg"
          onClick={handleInvestigate}
          disabled={isPoliceAlive && !selectedId}
          className="w-full gap-2 font-extrabold"
        >
          <span>كمّل لدور الدكتور</span>
          <ArrowLeft className="size-4" />
        </Button>
      </section>
    )
  }

  export default PolicePhase
