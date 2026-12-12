"use client"

import { Button } from "@/components/ui/button"
import type { CasinoGame, CasinoGamePlayer } from "@/games/casino/types"
import { ArrowRight, Flag } from "lucide-react"
import PlayersPoints from "./PlayersPoints"
import QuestionHeader from "./QuestionHeader"
import { useEffect, useState } from "react"
import { getFlagPath } from "../flags"
import FlagModal from "./FlagModal"

const CasinoPlay = ({
  game,
  onChangeScore,
  onNextQuestion,
}: {
  game: CasinoGame
  onChangeScore: (
    player: CasinoGamePlayer,
    action: "increase" | "decrease"
  ) => void
  onNextQuestion: () => void
}) => {
  const [showFlag, setShowFlag] = useState(false)

  const { currentQuestion, players } = game
  const FLAG_REGEX = /\[\[FLAG:([A-Z]{2})\]\]/
  const isFlagQuestion = currentQuestion?.category === "أعلام"

  const flagMatch = isFlagQuestion
    ? currentQuestion.text.match(FLAG_REGEX)
    : null

  const flagCode = flagMatch?.[1]

  const flag = getFlagPath(flagCode ?? "")

  // const flag = flagCode && flagCode in flags ? flagCode : undefined

  console.log(flag)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowFlag(false)
  }, [currentQuestion, setShowFlag])

  return (
    <section className="flex h-full w-full flex-col justify-between gap-6">
      {/* Question */}
      <QuestionHeader currentQuestion={currentQuestion} />

      {showFlag && (
        <FlagModal
          flag={flag}
          onClose={() => setShowFlag(false)}
          visible={showFlag}
        />
      )}

      {isFlagQuestion && flag && (
        <Button
          onClick={() => setShowFlag(true)}
          variant="outline"
          size="lg"
          className="w-full flex-row items-center justify-center gap-2"
        >
          <Flag size={18} className="text-secondary-foreground" />
          <span className="text-base font-bold text-secondary-foreground">
            أظهر العلم
          </span>
        </Button>
      )}

      {/* Switch Question */}
      <Button onClick={onNextQuestion} variant={"secondary"}>
        <ArrowRight />
        سؤال تاني
      </Button>

      {/* Points */}
      <PlayersPoints players={players} onChange={onChangeScore} />
    </section>
  )
}

export default CasinoPlay
