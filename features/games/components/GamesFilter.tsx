import { motion } from "framer-motion"
import { GameMode, GAMES_LIST } from "../data/games"
import { cn } from "@/lib/utils"
import { User, Users, UsersRound } from "lucide-react"

const SECTIONS: readonly {
  mode: GameMode
  title: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  {
    mode: "multi",
    title: "الكل",
    icon: UsersRound,
  },
  {
    mode: "solo",
    title: "فردي",
    icon: User,
  },
  {
    mode: "duo",
    title: "ثنائي",
    icon: Users,
  },
]

const GamesFilter = ({
  selected,
  onSelect,
}: {
  selected: GameMode
  onSelect: (m: GameMode) => void
}) => {
  return (
    <div
      role="tablist"
      aria-label="تصفية الألعاب حسب الوضع"
      className="grid grid-cols-3 gap-1.5 rounded-2xl border border-border bg-paper-warm p-1.5 shadow-2xs"
    >
      {SECTIONS.map((section) => {
        const Icon = section.icon
        const isActive = selected === section.mode
        return (
          <button
            key={section.mode}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(section.mode)}
            className={cn(
              "relative flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-black transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive
                ? "text-primary-foreground"
                : "text-ink-soft hover:text-ink"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="games-mode-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-primary shadow-xs"
              />
            )}

            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="size-4 shrink-0" />
              <span>{section.title}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default GamesFilter
