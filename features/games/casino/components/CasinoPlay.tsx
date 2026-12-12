"use client"

import { useState } from "react"
import { Flag, RotateCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { CasinoGame, CasinoGamePlayer } from "@/games/casino/types"
import { useOptionalSound } from "@/lib/sounds"
import { getFlagPath } from "../flags"
import FlagModal from "./FlagModal"
import PlayersPoints from "./PlayersPoints"
import QuestionHeader from "./QuestionHeader"

const FLAG_REGEX = /\[\[FLAG:([A-Z]{2})\]\]/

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
  const sound = useOptionalSound()

  const { currentQuestion, players } = game
  const questionKey = currentQuestion?.id ?? currentQuestion?.text ?? "empty"

  const [flagModalState, setFlagModalState] = useState<{
    questionKey: string
    open: boolean
  }>({
    questionKey,
    open: false,
  })

  const showFlag =
    flagModalState.questionKey === questionKey && flagModalState.open

  const isFlagQuestion = currentQuestion?.category === "أعلام"
  const flagMatch = isFlagQuestion
    ? currentQuestion?.text?.match(FLAG_REGEX)
    : null
  const flagCode = flagMatch?.[1]
  const flag = flagCode ? getFlagPath(flagCode) : undefined

  const openFlagModal = () => {
    if (!flag) return
    sound?.play("uiClick")
    setFlagModalState({ questionKey, open: true })
  }

  const closeFlagModal = () => {
    sound?.play("uiClick")
    setFlagModalState({ questionKey, open: false })
  }

  const handleNextQuestion = () => {
    sound?.play("uiClick")
    setFlagModalState({ questionKey: "pending", open: false })
    onNextQuestion()
  }

  return (
    <section
      className="flex h-full w-full flex-col justify-between gap-5"
      dir="rtl"
    >
      <div className="flex flex-col gap-4">
        {/* Question */}
        <QuestionHeader currentQuestion={currentQuestion} />

        {showFlag && (
          <FlagModal
            flag={flag || ""}
            visible={showFlag}
            onClose={closeFlagModal}
          />
        )}

        {/* Flag Action */}
        {isFlagQuestion && flag && (
          <Button size="lg" onClick={openFlagModal} variant="outline">
            <Flag className="size-4 text-copper" />
            <span>أظهر العلم</span>
          </Button>
        )}

        {/* Switch Question */}
        <Button
          type="button"
          onClick={handleNextQuestion}
          variant="secondary"
          size="lg"
          className="w-full gap-2 font-extrabold"
        >
          <RotateCw className="size-4" />
          <span>سؤال تاني</span>
        </Button>
      </div>

      {/* Points */}
      <PlayersPoints players={players} onChange={onChangeScore} />

      {/* Flag Modal */}
      {showFlag && flag && (
        <FlagModal
          key={questionKey}
          flag={flag}
          onClose={closeFlagModal}
          visible={showFlag}
        />
      )}
    </section>
  )
}

export default CasinoPlay
