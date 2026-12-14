"use client"

import { MessageCircle } from "lucide-react"

import { startElimination } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { useSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface DiscussionPhaseProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const DiscussionPhase = ({ game, onChange }: DiscussionPhaseProps) => {
  const { play } = useSound()

  const alivePlayers = game.players.filter((player) => player.alive)
  const silencedPlayers = alivePlayers.filter((player) => player.silenced)

  const handleStartVoting = () => {
    play("uiClick")
    onChange(startElimination(game))
  }

  return (
    <section className="flex w-full flex-col gap-6">
      <div className="border-b border-ink/20 pb-5">
        <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
          {`DAY ${game.night}`}
        </p>

        <h1 className="mt-2 text-4xl leading-relaxed font-black text-ink">
          المناقشة
        </h1>

        <p className="mt-3 text-sm leading-7 text-ink-soft">
          اتكلموا.
          <br />
          شكّوا في بعض.
          <br />
          وبعدين قرروا مين يخرج.
        </p>
      </div>

      <div className="rounded border border-ink/20 bg-paper-warm p-5">
        <div className="flex items-center gap-3">
          <MessageCircle className="size-5 text-copper" />
          <div>
            <h2 className="text-base font-bold text-ink">اللاعبين الأحياء</h2>
            <p className="mt-1 text-xs text-ink-soft">
              {`${alivePlayers.length} لاعبين`}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {alivePlayers.map((player) => (
            <span
              key={player.id}
              className={cn(
                "rounded border px-3 py-1.5 text-sm font-bold",
                player.silenced
                  ? "border-danger-brand/20 bg-danger-brand/10 text-danger-brand"
                  : "border-ink/20 bg-paper text-ink"
              )}
            >
              {player.name}
            </span>
          ))}
        </div>
      </div>

      {silencedPlayers.length > 0 && (
        <div className="rounded border border-danger-brand/20 bg-danger-brand/10 p-3">
          <p className="text-center text-sm font-bold text-danger-brand">
            {`${silencedPlayers.map((player) => player.name).join("، ")} مش هيشارك في الكلام.`}
          </p>
        </div>
      )}

      <Button
        type="button"
        onClick={handleStartVoting}
        className="w-full rounded-xl py-3.5 text-base font-extrabold text-primary-foreground"
      >
        نبدأ التصويت
      </Button>
    </section>
  )
}

export default DiscussionPhase
