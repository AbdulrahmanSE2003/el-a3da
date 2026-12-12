"use client"

import { useCallback, useState, type ReactNode } from "react"
import { Volume2, VolumeX } from "lucide-react"

import NotFound from "@/app/not-found"
import { setCategory } from "@/games/bomb/game"
import type { BombCategoryKey, BombGameState } from "@/games/bomb/types"
import { useContentSet } from "@/lib/content/use-content-set"
import { cn } from "@/lib/utils"
import { useBombSounds } from "../audio/use-bomb-sounds"
import BombPlay from "./BombPlay"
import ChooseCategory from "./ChooseCategory"
import Explosion from "./Explosion"

const BombGame = () => {
  const [gameState, setGameState] = useState<BombGameState | null>(null)
  const { snapshot, ready } = useContentSet("bomb")
  const {
    muted,
    toggleMuted,
    startRound,
    handleTimer,
    reset,
    stopTimerSounds,
  } = useBombSounds()

  const handleSetCategory = useCallback(
    (category: BombCategoryKey) => {
      if (!ready) return

      const newState = setCategory(category, snapshot.questions)
      if (!newState) return

      stopTimerSounds()
      startRound()
      setGameState(newState)
    },
    [ready, snapshot.questions, startRound, stopTimerSounds]
  )

  const handleGameFinished = useCallback(() => {
    stopTimerSounds()
    setGameState((current) =>
      current?.phase === "playing"
        ? { ...current, phase: "explosion" }
        : current
    )
  }, [stopTimerSounds])

  const handleRestart = useCallback(() => {
    reset()
    setGameState((current) =>
      current ? { ...current, phase: "setup" } : current
    )
  }, [reset])

  let content: ReactNode

  if (!gameState || gameState.phase === "setup") {
    content = (
      <ChooseCategory
        onSelectCategory={handleSetCategory}
        selectedCategory={gameState?.category}
        ready={ready}
      />
    )
  } else if (gameState.phase === "playing") {
    content = (
      <BombPlay
        game={gameState}
        onFinish={handleGameFinished}
        onTimer={handleTimer}
        onTimerStop={stopTimerSounds}
      />
    )
  } else if (gameState.phase === "explosion") {
    content = <Explosion onRestart={handleRestart} />
  } else {
    content = <NotFound />
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={toggleMuted}
          aria-pressed={muted}
          aria-label={muted ? "تشغيل صوت القنبلة" : "كتم صوت القنبلة"}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-[11px] font-extrabold shadow-[2px_2px_0_var(--color-ink)] transition-all active:translate-y-px",
            muted
              ? "border-danger-brand/40 bg-danger-brand/10 text-danger-brand"
              : "border-ink/20 bg-paper-warm text-ink hover:border-ink"
          )}
        >
          {muted ? (
            <VolumeX className="size-3.5" />
          ) : (
            <Volume2 className="size-3.5 text-copper" />
          )}
          <span>{muted ? "الصوت مقفول" : "الصوت شغال"}</span>
        </button>
      </div>

      {content}
    </div>
  )
}

export default BombGame
