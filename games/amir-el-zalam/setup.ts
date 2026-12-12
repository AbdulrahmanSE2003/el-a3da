import type { Player } from "@/store/party-store"
import type { AmirPlayer, AmirRole } from "./types"

const shuffleArray = <T>(items: T[]): T[] => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const assignRoles = (
  players: Player[],
  mafiaCount: number
): AmirPlayer[] => {
  const maxMafia = Math.floor(players.length / 2)

  if (players.length < 3) {
    throw new Error("At least 3 players are required")
  }

  if (mafiaCount < 1 || mafiaCount > maxMafia) {
    throw new Error("Invalid Mafia count")
  }

  const civilianCount = Math.max(0, players.length - mafiaCount - 2)

  const roles = shuffleArray<AmirRole>([
    ...Array<AmirRole>(mafiaCount).fill("mafia"),
    "police",
    "doctor",
    ...Array<AmirRole>(civilianCount).fill("civilian"),
  ])

  const orderedPlayers = shuffleArray(players)

  return orderedPlayers.map((player, index) => ({
    id: player.id,
    name: player.name,
    role: roles[index] ?? "civilian",
    alive: true,
    silenced: false,
  }))
}
