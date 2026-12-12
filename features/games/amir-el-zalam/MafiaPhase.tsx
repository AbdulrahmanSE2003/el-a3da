"use client"

import {
  ArrowLeft,
  Check,
  type LucideIcon,
  Skull,
  Users,
  VolumeX,
} from "lucide-react"

import {
  setMafiaKillTarget,
  setMafiaSilenceTarget,
  startPolicePhase,
} from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

interface MafiaPhaseProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const MafiaPhase = ({ game, onChange }: MafiaPhaseProps) => {
  const sound = useOptionalSound()

  const killTargetId = game.nightActions.mafiaKillTargetId
  const silenceTargetId = game.nightActions.mafiaSilenceTargetId

  const alivePlayers = game.players.filter((player) => player.alive)
  const mafiaPlayers = alivePlayers.filter((player) => player.role === "mafia")
  const killTargets = alivePlayers.filter((player) => player.role !== "mafia")
  const silenceTargets = alivePlayers

  const selectedKillPlayer = alivePlayers.find((p) => p.id === killTargetId)
  const selectedSilencePlayer = alivePlayers.find(
    (p) => p.id === silenceTargetId
  )

  const handleKillTarget = (playerId: string) => {
    sound?.play("uiClick")
    onChange(setMafiaKillTarget(game, playerId))
  }

  const handleSilenceTarget = (playerId: string) => {
    sound?.play("uiClick")
    onChange(setMafiaSilenceTarget(game, playerId))
  }

  const canContinue = killTargetId !== null && silenceTargetId !== null

  const handleContinue = () => {
    if (!canContinue) return
    sound?.play("uiClick")
    onChange(startPolicePhase(game))
  }

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            NIGHT {game.night} • MAFIA TURN
          </span>
          <span className="rounded-full border border-danger-brand/30 bg-danger-brand/10 px-2.5 py-0.5 text-[11px] font-extrabold text-danger-brand">
            {mafiaPlayers.length} مافيا صاحيين
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          دور المافيا
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          المافيا يفتحوا عينيهم في صمت ويختاروا ضحية القتل وضحية الكتم.
        </p>
      </div>

      {/* Active Mafia Roster */}
      <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-danger-brand" />
            <p className="text-sm font-extrabold text-ink">المافيا في اللعبة</p>
          </div>
          <span className="font-mono text-xs text-ink-soft">
            {mafiaPlayers.length}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {mafiaPlayers.map((player) => (
            <span
              key={player.id}
              className="inline-flex items-center gap-1.5 rounded-md border border-danger-brand/30 bg-danger-brand/10 px-3 py-1 text-xs font-extrabold text-danger-brand"
            >
              <Skull className="size-3.5" />
              <span>{player.name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Kill Target Selection */}
      <TargetSection
        title="مين هيموت؟"
        description="اختاروا لاعب واحد للتصفية الليلة."
        icon={Skull}
        accent="danger"
        players={killTargets}
        selectedId={killTargetId}
        onSelect={handleKillTarget}
      />

      {/* Silence Target Selection */}
      <TargetSection
        title="مين هيسكت؟"
        description="يتمنع من الكلام في نقاش الصبح (ممكن تختاروا حد من المافيا للتمويه)."
        icon={VolumeX}
        accent="copper"
        players={silenceTargets}
        selectedId={silenceTargetId}
        showMafiaBadge
        onSelect={handleSilenceTarget}
      />

      {/* Selection Summary Strip */}
      <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-ink/15 bg-paper-warm p-3.5 text-xs">
        <div className="rounded-lg border border-ink/10 bg-paper px-3 py-2">
          <span className="block text-[11px] font-semibold text-ink-soft">
            هدف القتل
          </span>
          <span className="mt-0.5 block truncate font-extrabold text-danger-brand">
            {selectedKillPlayer?.name ?? "لسه متحددش"}
          </span>
        </div>

        <div className="rounded-lg border border-ink/10 bg-paper px-3 py-2">
          <span className="block text-[11px] font-semibold text-ink-soft">
            هدف الكتم
          </span>
          <span className="mt-0.5 block truncate font-extrabold text-copper">
            {selectedSilencePlayer?.name ?? "لسه متحددش"}
          </span>
        </div>
      </div>

      {/* Next Phase Action */}
      <Button
        type="button"
        size="lg"
        disabled={!canContinue}
        onClick={handleContinue}
        className="w-full gap-2 font-extrabold"
      >
        <span>كمّل لدور الظابط</span>
        <ArrowLeft className="size-4" />
      </Button>
    </section>
  )
}

interface TargetSectionProps {
  title: string
  description: string
  icon: LucideIcon
  accent: "danger" | "copper"
  players: AmirGameState["players"]
  selectedId: string | null
  showMafiaBadge?: boolean
  onSelect: (playerId: string) => void
}

const TargetSection = ({
  title,
  description,
  icon: Icon,
  accent,
  players,
  selectedId,
  showMafiaBadge = false,
  onSelect,
}: TargetSectionProps) => {
  const isDanger = accent === "danger"

  return (
    <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-paper",
            isDanger ? "text-danger-brand" : "text-copper"
          )}
        >
          <Icon className="size-5" />
        </div>

        <div>
          <h2 className="text-base font-black text-ink">{title}</h2>
          <p className="mt-0.5 text-xs leading-5 text-ink-soft">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {players.map((player) => {
          const selected = selectedId === player.id

          return (
            <button
              key={player.id}
              type="button"
              onClick={() => onSelect(player.id)}
              aria-pressed={selected}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-2 rounded-lg border-2 px-3.5 py-3 text-right text-sm font-extrabold transition-all",
                selected
                  ? isDanger
                    ? "border-danger-brand bg-danger-brand/12 text-danger-brand shadow-[2px_2px_0_var(--color-ink)]"
                    : "border-copper bg-copper/15 text-copper shadow-[2px_2px_0_var(--color-ink)]"
                  : "border-ink/15 bg-paper text-ink hover:border-ink/40"
              )}
            >
              <span className="truncate">{player.name}</span>

              <span className="flex shrink-0 items-center gap-1.5">
                {showMafiaBadge && player.role === "mafia" && (
                  <span className="rounded bg-danger-brand/15 px-1.5 py-0.5 text-[10px] font-bold text-danger-brand">
                    مافيا
                  </span>
                )}
                {selected && <Check className="size-4 stroke-[2.5]" />}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MafiaPhase
