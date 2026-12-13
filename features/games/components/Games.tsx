"use client"

import { useState } from "react"

import { useSound } from "@/lib/sounds"
import { type GameMode } from "../data/games"
import GamesFilter from "./GamesFilter"
import GamesList from "./GamesList"
import FeaturedGame from "./FeaturedGame"

export default function Games() {
  const [selectedMode, setSelectedMode] = useState<GameMode>("multi")
  const sound = useSound()

  const handleSelect = (mode: GameMode) => {
    if (mode === selectedMode) return

    sound?.play("uiClick")
    setSelectedMode(mode)
  }

  return (
    <div className="flex flex-col gap-6">
      <GamesFilter onSelect={handleSelect} selected={selectedMode} />
      <FeaturedGame />
      <GamesList selected={selectedMode}  />
    </div>
  )
}
