"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import Spinner from "@/components/ui/Spinner"
import type { PartyPlayer } from "@/store/party-store"
import { useSheikh } from "@/hooks/use-sheikh"
import { useSound } from "@/lib/sounds"
import { RevealedPhase } from "./RevealedPhase"
import { QuestionsPhase } from "./QuestionsPhase"

interface SheikhSectionProps {
  players: PartyPlayer[]
}

export default function SheikhSection({ players }: SheikhSectionProps) {
  const {
    sheikh,
    phase,
    currentQuestion,
    chooseSheikh,
    startQuestions,
    nextQuestion,
    reset,
  } = useSheikh(players)

  const { play } = useSound()
  const router = useRouter()

  useEffect(() => {
    if (players.length === 0) {
      router.replace("/platform/players?redirect=/platform/sheikh")
    }
  }, [players.length, router])

  if (players.length === 0) return null

  const handleNextQuestion = () => {
    play("flip")
    nextQuestion()
  }

  return (
    <section className="relative z-10 flex h-full w-full flex-col items-center">
      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col p-6">
        {phase === "idle" && (
          <div className="my-auto flex h-full flex-1 items-center justify-center">
            <Spinner players={players} onChoosePlayer={chooseSheikh} />
          </div>
        )}

        {phase === "revealed" && sheikh && (
          <RevealedPhase sheikh={sheikh} onStartQuestions={startQuestions} />
        )}

        {phase === "questions" && sheikh && (
          <QuestionsPhase
            sheikh={sheikh}
            currentQuestion={currentQuestion}
            onNextQuestion={handleNextQuestion}
            onReset={reset}
          />
        )}
      </div>
    </section>
  )
}
