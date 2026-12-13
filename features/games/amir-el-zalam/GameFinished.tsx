"use client"

import Link from "next/link"
import {
  ArrowLeft,
  RotateCcw,
  Shield,
  Skull,
  Stethoscope,
  Trophy,
  UserCheck,
  Users,
} from "lucide-react"

import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { useOptionalSound, useSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import { createAmirGame } from "@/games/amir-el-zalam/game"

type Role = AmirGameState["players"][number]["role"]

interface GameFinishedProps {
  game: AmirGameState
  onRestart: () => void
}

const ROLE_BADGES: Record<
  Role,
  {
    label: string
    icon: React.ComponentType<{ className?: string }>
    className: string
  }
> = {
  mafia: {
    label: "مافيا",
    icon: Skull,
    className: "border-danger-brand/30 bg-danger-brand/10 text-danger-brand",
  },
  police: {
    label: "ظابط",
    icon: Shield,
    className: "border-copper/30 bg-copper/10 text-copper",
  },
  doctor: {
    label: "دكتور",
    icon: Stethoscope,
    className: "border-emerald-700/30 bg-emerald-700/10 text-emerald-800",
  },
  civilian: {
    label: "صالح",
    icon: UserCheck,
    className: "border-ink/15 bg-paper text-ink",
  },
}

const GameFinished = ({ game, onRestart }: GameFinishedProps) => {
  const { play } = useSound()

  const mafiaWon = game.winner === "mafia"
  const aliveCount = game.players.filter((player) => player.alive).length

  mafiaWon ? play("mafiaWin") : play("victory")

  const restar = () => {
    // onChange()
  }

  return (
    <section className="flex w-full flex-col gap-5">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            GAME OVER • NIGHT {game.night}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper-warm px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
            <Users className="size-3.5 text-copper" />
            <span>
              {aliveCount} / {game.players.length} أحياء
            </span>
          </span>
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          خلصت اللعبة
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
          القعدة عرفت مين كسب — وده كشف الأدوار النهائي للكل.
        </p>
      </div>

      {/* Winner Banner Card */}
      <div
        className={cn(
          "shadow-brutal flex flex-col items-center rounded-xl border-2 border-ink p-7 text-center",
          mafiaWon ? "bg-ink text-paper" : "bg-paper-warm text-ink"
        )}
      >
        <div
          className={cn(
            "flex size-16 items-center justify-center rounded-full border-2",
            mafiaWon
              ? "border-danger-brand/40 bg-danger-brand/15 text-danger-brand"
              : "border-copper/40 bg-copper/15 text-copper"
          )}
        >
          {mafiaWon ? (
            <Skull className="size-8" />
          ) : (
            <Trophy className="size-8" />
          )}
        </div>

        <p className="mt-4 font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
          WINNER
        </p>

        <h2 className="mt-1.5 text-4xl font-black tracking-tight">
          {mafiaWon ? "المافيا كسبت" : "الصالحين كسبوا"}
        </h2>

        <p
          className={cn(
            "mt-2 max-w-xs text-xs leading-5",
            mafiaWon ? "text-paper/75" : "text-ink-soft"
          )}
        >
          {mafiaWon
            ? "المافيا سيطروا على القعدة وقلبوا الموازين في السر."
            : "المدينة كشفت اللعب وقدرت تخلص من المافيا."}
        </p>
      </div>

      {/* Final Roles Reveal List */}
      <div className="shadow-brutal rounded-xl border-2 border-ink bg-paper-warm p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold text-ink">
            أدوار اللاعبين
          </span>
          <span className="font-mono text-[11px] text-ink-soft">
            {game.players.length} لاعبين
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {game.players.map((player) => {
            const roleMeta = ROLE_BADGES[player.role]
            const RoleIcon = roleMeta.icon

            return (
              <div
                key={player.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg border border-ink/15 bg-paper px-4 py-3",
                  !player.alive && "opacity-75"
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="truncate text-sm font-extrabold text-ink">
                    {player.name}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold",
                      player.alive
                        ? "bg-emerald-700/10 text-emerald-800"
                        : "bg-ink/10 text-ink-soft"
                    )}
                  >
                    {player.alive ? "حي" : "خرج"}
                  </span>
                </div>

                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-extrabold",
                    roleMeta.className
                  )}
                >
                  <RoleIcon className="size-3.5" />
                  <span>{roleMeta.label}</span>
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2.5">
        <Button
          type="button"
          size="lg"
          asChild
          onClick={onRestart}
          className="w-full gap-2 font-extrabold"
        >
            <RotateCcw className="size-4" />
            <span>جولة جديدة بنفس اللاعبين</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          asChild
          className="w-full gap-2 font-bold"
        >
          <Link href="/platform/games">
            <span>رجوع للألعاب</span>
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

export default GameFinished
