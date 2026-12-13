import { useMemo } from "react"
import { GameMode, GAMES_LIST } from "../data/games"
import GameCard from "./GameCard"
import { Gamepad2 } from "lucide-react"

const GamesList = ({
  selected,
}: {
  selected: GameMode
}) => {
  const filteredGames = useMemo(() => {
    if (selected === "multi") return GAMES_LIST

    return GAMES_LIST.filter((game) => (game.mode ?? "multi") === selected)
  }, [selected])
  const filteredSoonGames = filteredGames.filter((game) => !game.href)
  const availableGames = filteredGames.filter((game) => !!game.href)

  return (
    <>
      {availableGames.length > 0 ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h2 className="text-base font-black text-ink">جميع الألعاب</h2>

            <span className="text-xs font-bold text-muted-foreground tabular-nums">
              {availableGames.length} ألعاب
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {availableGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
          <Gamepad2 className="mb-2 size-8 text-muted-foreground" />

          <p className="text-sm font-bold text-ink">
            لا توجد ألعاب في هذا الوضع حالياً
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            جرّب اختيار وضع آخر من الأعلى.
          </p>
        </div>
      )}
      {filteredSoonGames.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-black text-ink">قريباً في القعدة</h2>
            <span className="text-xs font-bold text-muted-foreground tabular-nums">
              {filteredSoonGames.length} ألعاب
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {filteredSoonGames.map((game) => (
              <GameCard key={game.id} game={game} variant="soon" />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default GamesList
