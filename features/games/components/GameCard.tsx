"use client"

import Image from "next/image"
import Link from "next/link"
import { Gamepad2, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import type { GameItem } from "../data/games"

interface GameCardProps {
  game: GameItem
  variant?: "default" | "soon"
}

export default function GameCard({ game, variant = "default" }: GameCardProps) {
  const sound = useSound()
  const isSoon = variant === "soon"

  const content = (
    <>
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-danger-brand">
        {game.imageSrc ? (
          <Image
            fill
            src={game.imageSrc}
            alt={game.title}
            sizes="(max-width: 640px) 50vw, 300px"
            className={cn(
              "object-cover transition-transform duration-500",
              !isSoon && "group-hover:scale-105",
              isSoon && "grayscale-[35%]"
            )}
          />
        ) : (
          <Gamepad2 className="size-10 text-accent-theme" />
        )}

        {isSoon ? (
          <span className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-center gap-1.5 rounded-xl border border-paper-warm/20 bg-ink/85 px-3 py-2 text-[10px] font-black text-paper-warm shadow-lg backdrop-blur-md">
            <Clock className="size-3.5 text-copper" />
            قريباً
          </span>
        ) : (
          <div className="absolute top-1.5 left-1.5 flex justify-between">
            {game.isRecommended && (
              <span className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-ink/90 px-2.5 py-0.5 text-[10px] font-extrabold text-paper-warm shadow-sm">
                مقترحة
              </span>
            )}

            {game.isNew && (
              <span className="ms-auto inline-flex items-center gap-1 rounded-full border border-copper/40 bg-copper px-2.5 py-0.5 text-[10px] font-black text-paper-warm shadow-sm">
                جديد
              </span>
            )}
          </div>
        )}
      </div>

      <div className="mt-3 w-full space-y-1 px-0.5 pb-0.5">
        <h3 className="line-clamp-1 text-sm font-black text-ink">
          {game.title}
        </h3>

        <p className="line-clamp-2 text-xs font-semibold text-ink-soft">
          {game.description}
        </p>
      </div>
    </>
  )

  const className = cn(
    "group flex w-full flex-col overflow-hidden rounded-3xl border p-3 text-start transition-all",
    isSoon
      ? "cursor-default border-dashed border-border bg-card/50 opacity-80"
      : "border-accent-theme/50 bg-paper-warm hover:-translate-y-0.5 hover:border-copper focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:translate-y-0.5"
  )

  if (!game.href || isSoon) {
    return <div className={className}>{content}</div>
  }

  return (
    <Button asChild variant="ghost" className="h-auto rounded-3xl p-0">
      <Link
        href={game.href!}
        onClick={() => sound?.play("uiClick")}
        className={className}
      >
        {content}
      </Link>
    </Button>
  )
}
