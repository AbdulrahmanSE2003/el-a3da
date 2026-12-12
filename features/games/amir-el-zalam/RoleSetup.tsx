"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Edit3,
  Minus,
  Play,
  Plus,
  Shield,
  Skull,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { createGame, startRoleReveal } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { usePartyStore } from "@/store/party-store"
import { cn } from "@/lib/utils"
import { GameGuideModal } from "./GameGuide"

interface RoleSetupProps {
  onStart: (game: AmirGameState) => void
}

const MIN_PLAYERS = 3

const RoleSetup = ({ onStart }: RoleSetupProps) => {
  const players = usePartyStore((state) => state.players)
  const playerCount = players.length

  const maxMafia = Math.max(0, Math.floor(playerCount / 2))
  const [desiredMafia, setDesiredMafia] = useState(1)

  const mafiaCount = useMemo(() => {
    if (maxMafia === 0) return 0
    return Math.min(Math.max(1, desiredMafia), maxMafia)
  }, [desiredMafia, maxMafia])

  const hasCop = playerCount >= MIN_PLAYERS ? 1 : 0
  const hasDoctor = playerCount >= MIN_PLAYERS ? 1 : 0
  const civilianCount = Math.max(
    0,
    playerCount - mafiaCount - hasCop - hasDoctor
  )

  const canDecrease = mafiaCount > 1
  const canIncrease = mafiaCount < maxMafia
  const canStart =
    playerCount >= MIN_PLAYERS && mafiaCount >= 1 && mafiaCount <= maxMafia

  const handleStart = () => {
    if (!canStart) return
    const game = createGame(players, mafiaCount)
    onStart(startRoleReveal(game))
  }

  return (
    <section className="flex w-full flex-col gap-5" dir="rtl">
      {/* Header */}
      <div className="border-b border-ink/10 pb-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            AMIR EL ZALAM
          </span>
          <GameGuideModal />
        </div>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">
          أمير الظلام
        </h1>

        <p className="mt-2 text-sm leading-7 text-ink-soft">
          ظبط عدد المافيا الأول، وبعدها كل لاعب يستلم الموبايل ويشوف دوره في
          السر.
        </p>
      </div>

      {/* Players Summary + Roster Link */}
      <div className="flex items-center justify-between rounded-md border border-ink/15 bg-paper-warm p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md border border-ink/15 bg-paper text-copper">
            <Users className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink">اللاعبين في القعدة</p>
            <p className="font-mono text-xs text-ink-soft">
              {playerCount === 0
                ? "مفيش لاعبين متسجلين"
                : playerCount === 1
                  ? "لاعب واحد"
                  : playerCount === 2
                    ? "لاعبين"
                    : `${playerCount} لاعبين`}
            </p>
          </div>
        </div>

        <Button asChild variant="outline" size="sm">
          <Link href="/platform/players?redirect=/platform/games/amir-el-zalam">
            تعديل القائمة
          </Link>
        </Button>
      </div>

      {/* Mafia Counter Card */}
      <div className="rounded-md border border-ink/15 bg-paper-warm p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-base font-extrabold text-ink">عدد المافيا</p>
            <p className="mt-1 text-xs text-ink-soft">
              {maxMafia > 0
                ? `المتاح من 1 لحد ${maxMafia} (أقل من نص العدد)`
                : "أضف 3 لاعبين على الأقل لتحديد المافيا"}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              onClick={() => setDesiredMafia((c) => Math.max(1, c - 1))}
              disabled={!canDecrease}
              aria-label="تقليل عدد المافيا"
            >
              <Minus className="size-4" />
            </Button>

            <span className="w-9 text-center font-mono text-2xl font-black text-ink tabular-nums">
              {mafiaCount}
            </span>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              onClick={() => setDesiredMafia((c) => Math.min(maxMafia, c + 1))}
              disabled={!canIncrease}
              aria-label="زيادة عدد المافيا"
            >
              <Plus className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Role Breakdown Grid (4 cards -> balanced 2x2 or 4-col row) */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <RoleCountCard
          label="مافيا"
          count={mafiaCount}
          icon={Skull}
          accentClass="text-danger-brand"
        />
        <RoleCountCard
          label="ظابط"
          count={hasCop}
          icon={Shield}
          accentClass="text-copper"
        />
        <RoleCountCard
          label="دكتور"
          count={hasDoctor}
          icon={Stethoscope}
          accentClass="text-emerald-700"
        />
        <RoleCountCard
          label="صالح"
          count={civilianCount}
          icon={UserCheck}
          accentClass="text-ink"
        />
      </div>

      {/* Warning Banner */}
      {playerCount < MIN_PLAYERS && (
        <div
          role="alert"
          className="rounded-md border-2 border-ink bg-paper-warm px-4 py-3 text-center text-sm font-bold text-ink"
        >
          محتاجين {MIN_PLAYERS} لاعبين على الأقل عشان نبدأ القعدة.
        </div>
      )}

      {players.length < 3 && (
        <Button
          asChild

          variant={"outline"}

          onClick={handleStart}

          disabled={!canStart}
        >
          <Link
            href={"/platform/players?redirect=/platform/games/amir-el-zalam"}
          >
            <Edit3 className="size-4 fill-current" />
            عدل اللعيبة
          </Link>
        </Button>
      )}

      {/* Primary Action */}
      <Button
        type="button"
        size="lg"
        onClick={handleStart}
        disabled={!canStart}
        className="w-full gap-2"
      >
        <Play className="size-4 fill-current" />
        <span>ابدأ اللعبة</span>
      </Button>
    </section>
  )
}

interface RoleCountCardProps {
  label: string
  count: number
  icon: React.ComponentType<{ className?: string }>
  accentClass?: string
}

const RoleCountCard = ({
  label,
  count,
  icon: Icon,
  accentClass = "text-ink",
}: RoleCountCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-md border border-ink/15 bg-paper px-3 py-3.5 text-center">
      <Icon className={cn("mb-1.5 size-4", accentClass)} />
      <span className="font-mono text-xl font-black text-ink tabular-nums">
        {count}
      </span>
      <span className="mt-0.5 text-xs font-semibold text-ink-soft">
        {label}
      </span>
    </div>
  )
}

export default RoleSetup
