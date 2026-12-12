"use client"

import {
  ArrowLeft,
  Moon,
  Shield,
  Skull,
  Stethoscope,
  Trophy,
  UserCheck,
  Users,
} from "lucide-react"

import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { checkWinner } from "@/games/amir-el-zalam/rules"
import { setWinner, startNextNight } from "@/games/amir-el-zalam/game"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"

type Role = AmirGameState["players"][number]["role"]

interface EliminationResultProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
}

const ROLE_CONFIG: Record<
  Role,
  {
    label: string
    icon: React.ComponentType<{ className?: string }>
    badgeClass: string
  }
> = {
  mafia: {
    label: "مافيا",
    icon: Skull,
    badgeClass: "border-danger-brand/30 bg-danger-brand/10 text-danger-brand",
  },
  police: {
    label: "ظابط",
    icon: Shield,
    badgeClass: "border-copper/30 bg-copper/10 text-copper",
  },
  doctor: {
    label: "دكتور",
    icon: Stethoscope,
    badgeClass: "border-emerald-700/30 bg-emerald-700/10 text-emerald-800",
  },
  civilian: {
    label: "صالح",
    icon: UserCheck,
    badgeClass: "border-ink/20 bg-paper text-ink",
  },
}

const EliminationResult = ({ game, onChange }: EliminationResultProps) => {
  const sound = useOptionalSound()

  const player = game.players.find(
    (item) => item.id === game.eliminatedPlayerId
  )

  if (!player) return null

  const winner = checkWinner(game)
  const roleMeta = ROLE_CONFIG[player.role]
  const RoleIcon = roleMeta.icon
  const aliveCount = game.players.filter((item) => item.alive).length

  const handleContinue = () => {
    sound?.play("uiClick")

    if (winner) {
      onChange(setWinner(game, winner))
      return
    }

    onChange(startNextNight(game))
  }

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            DAY {game.night} • VOTE RESULT
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper-warm px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
            <Users className="size-3.5 text-copper" />
            <span>{aliveCount} متبقيين</span>
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          القرار طلع
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          التصويت خلص وده اللاعب اللي خرج من القعدة.
        </p>
      </div>

      {/* Eliminated Player & Role Card */}
      <div className="shadow-brutal flex flex-col items-center rounded-xl border-2 border-ink bg-paper-warm p-7 text-center">
        <div className="flex size-16 items-center justify-center rounded-full border-2 border-danger-brand/30 bg-danger-brand/10 text-danger-brand">
          <Skull className="size-8" />
        </div>

        <span className="mt-4 text-xs font-bold text-ink-soft">تم استبعاد</span>

        <h2 className="mt-1 text-3xl font-black tracking-tight text-ink">
          {player.name}
        </h2>

        <p className="mt-1.5 text-xs font-semibold text-ink-soft">
          خرج من اللعبة نهائيًا.
        </p>

        {/* Revealed Role */}
        <div className="mt-6 w-full border-t border-ink/15 pt-5">
          <p className="text-xs font-bold text-ink-soft">دوره الحقيقي كان</p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-base font-black">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-base font-black",
                roleMeta.badgeClass
              )}
            >
              <RoleIcon className="size-4" />
              <span>{roleMeta.label}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Game Over Alert if Winner Decided */}
      {winner && (
        <div className="flex items-center justify-center gap-2.5 rounded-xl border-2 border-ink bg-copper/15 px-4 py-3 text-sm font-black text-ink">
          <Trophy className="size-4 shrink-0 text-copper" />
          <span>النتيجة النهائية لللعبة اتحسمت بالتصويت ده!</span>
        </div>
      )}

      {/* Next Action */}
      <Button
        type="button"
        size="lg"
        onClick={handleContinue}
        className="w-full gap-2 font-extrabold"
      >
        {winner ? (
          <>
            <Trophy className="size-4" />
            <span>اعرفوا مين كسب</span>
          </>
        ) : (
          <>
            <Moon className="size-4" />
            <span>كمّلوا لليلة الجاية</span>
            <ArrowLeft className="size-4" />
          </>
        )}
      </Button>
    </section>
  )
}

export default EliminationResult
