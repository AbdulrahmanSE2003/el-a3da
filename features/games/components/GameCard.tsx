"use client"

import Link from "next/link"
import {
  ArrowUpLeft,
  Bomb,
  Dices,
  Ghost,
  Glasses,
  Lock,
  Mic2Icon,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import type { GameIconName, GameItem } from "../data/games"
import { gameThemes } from "../lib/gameTheme"

const GAME_ICON_MAP: Record<GameIconName, LucideIcon> = {
  dices: Dices,
  bomb: Bomb,
  mic: Mic2Icon,
  ghost: Ghost,
  glasses: Glasses,
}

interface GameCardProps {
  game: GameItem
}

export function GameCard({ game }: GameCardProps) {
  const t = gameThemes[game.theme]
  const Icon = GAME_ICON_MAP[game.iconName]
  const isAvailable = game.status === "متاحة"
  const sound = useOptionalSound()

  const handleClick = () => {
    sound?.play("uiClick")
  }

  const cardBody = (
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border-2 p-5 transition-all duration-200",
        t.card,
        isAvailable
          ? cn(
              "cursor-pointer hover:-translate-x-1 hover:-translate-y-1",
              t.hoverShadow
            )
          : "cursor-not-allowed opacity-80",
        game.isRecommended &&
          "ring-2 ring-copper/80 ring-offset-2 ring-offset-paper"
      )}
    >
      {/* Recommended Badge (Top-Right) */}
      {game.isRecommended && (
        <div className="absolute top-0 right-0 z-20 flex items-center gap-1 rounded-bl-lg bg-copper px-3 py-1 text-[10px] font-black text-paper shadow-sm">
          <Sparkles className="size-3 fill-current" aria-hidden="true" />
          <span>ترشيح القعدة</span>
        </div>
      )}

      {/* New Badge (Top-Left to avoid overlap) */}
      {game.isNew && (
        <div className="absolute top-0 right-0 z-20 flex items-center gap-1 rounded-bl-lg bg-paper px-3 py-1 text-xs font-black text-ink shadow-sm">
          <Sparkles className="size-3 fill-current" aria-hidden="true" />
          <span>لعبة جديدة</span>
        </div>
      )}

      {/* Decorative Background Icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -left-5 opacity-20 transition-transform duration-300 group-hover:scale-110"
      >
        <Icon className={cn("size-40", t.iconBg)} strokeWidth={1} />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between">
        <div className="min-h-6 pt-1">
          {!isAvailable && (
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                t.badge
              )}
            >
              {game.status}
            </span>
          )}
        </div>

        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-lg border-2 p-2 shadow-[2px_2px_0_rgba(0,0,0,0.4)] transition-transform group-hover:rotate-6",
            t.iconBox
          )}
        >
          <Icon className="size-6" strokeWidth={2} aria-hidden="true" />
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 mt-8">
        <h2
          className={cn(
            "text-2xl font-black tracking-tight transition-colors",
            t.title
          )}
        >
          {game.title}
        </h2>

        <p
          className={cn(
            "mt-2 text-xs leading-relaxed font-semibold",
            t.description
          )}
        >
          {game.description}
        </p>

        <div className="mt-6 flex items-center justify-end">
          <span
            aria-hidden="true"
            className={cn(
              "flex size-9 items-center justify-center rounded-lg border transition-all",
              isAvailable
                ? cn(
                    t.actionBtn,
                    "group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  )
                : "border-zinc-800 bg-zinc-900 text-zinc-500"
            )}
          >
            {isAvailable ? (
              <ArrowUpLeft className="size-4 stroke-[2.5]" />
            ) : (
              <Lock className="size-3.5" />
            )}
          </span>
        </div>
      </div>
    </article>
  )

  if (isAvailable && game.href) {
    return (
      <Link
        href={game.href}
        onClick={handleClick}
        className="block outline-none"
      >
        {cardBody}
      </Link>
    )
  }

  return cardBody
}
