"use client"

import { Gamepad2, User, Users, UsersRound } from "lucide-react"

import { GameMode, GAMES_LIST, type GameItem } from "../data/games"
import { GameCard } from "./GameCard"

type GameItemWithMode = GameItem & {
  mode?: GameMode
}

const SECTIONS: {
  mode: GameMode
  title: string
  subtitle: string
  icon: typeof Users
}[] = [
  {
    mode: "solo",
    title: "ألعاب فردية",
    subtitle: "لما تلعب لوحدك وتختبر نفسك.",
    icon: User,
  },
  {
    mode: "duo",
    title: "ألعاب ثنائية",
    subtitle: "تحدي مباشر بين اتنين بس.",
    icon: Users,
  },
  {
    mode: "multi",
    title: "ألعاب جماعية",
    subtitle: "جو القعدة الحقيقي للشلة كلها.",
    icon: UsersRound,
  },
]

function resolveMode(game: GameItemWithMode): GameMode {
  return game.mode ?? "multi"
}

export default function Games() {
  const typedGames = GAMES_LIST as GameItemWithMode[]

  const grouped: Record<GameMode, GameItemWithMode[]> = {
    solo: typedGames.filter((game) => resolveMode(game) === "solo"),
    duo: typedGames.filter((game) => resolveMode(game) === "duo"),
    multi: typedGames.filter((game) => resolveMode(game) === "multi"),
  }

  return (
    <div className="flex flex-col gap-8" dir="rtl">
      {SECTIONS.map((section) => {
        const SectionIcon = section.icon
        const items = grouped[section.mode]

        return (
          <section
            key={section.mode}
            aria-labelledby={`games-mode-${section.mode}`}
            className="flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between gap-2 border-b-2 border-ink/15 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg border-2 border-ink bg-paper-warm shadow-[2px_2px_0_var(--color-ink)]">
                  <SectionIcon
                    className="size-4 text-copper"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2
                    id={`games-mode-${section.mode}`}
                    className="text-lg font-black text-ink"
                  >
                    {section.title}
                  </h2>
                  <p className="text-xs font-semibold text-ink-soft">
                    {section.subtitle}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-ink/20 bg-paper-warm px-2.5 py-0.5 font-mono text-xs font-extrabold text-ink tabular-nums">
                {items.length}
              </span>
            </div>

            {items.length > 0 ? (
              <div className="flex flex-col gap-4">
                {items.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/25 bg-paper-warm/50 px-4 py-5 text-xs font-bold text-ink-soft">
                <Gamepad2 className="size-4 opacity-70" aria-hidden="true" />
                <span>قريبًا هنضيف ألعاب في القسم ده.</span>
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
