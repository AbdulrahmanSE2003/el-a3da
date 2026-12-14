"use client"

import { useEffect, useRef, useState } from "react"
import { RefreshCw, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import Qa3daCard from "@/components/ui/Qa3daCard"

interface QuestionsPhaseProps {
  sheikh: { name: string }
  currentQuestion: { id: string; text: string; category?: string } | null
  onNextQuestion: () => void
  onReset: () => void
}

export function QuestionsPhase({
  sheikh,
  currentQuestion,
  onNextQuestion,
  onReset,
}: QuestionsPhaseProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  if (!currentQuestion) return null

  const handleNext = () => {
    if (isFlipped) return

    setIsFlipped(true)

    timeoutRef.current = setTimeout(() => {
      onNextQuestion()
      setIsFlipped(false)
    }, 1500)
  }

  return (
    <div className="flex w-full flex-1 flex-col items-center">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="mb-1 text-2xl font-bold text-ink-glow">
          شيخ الحارة — {sheikh.name}
        </h1>
        <p className="text-sm font-medium text-ink-soft/80">
          جاوب بصراحة... ولا تتهرب 😉
        </p>
      </div>

      {/* Card */}
      <Qa3daCard
        isFlipped={isFlipped}
        text={currentQuestion.text}
        id={currentQuestion.id}
        category={currentQuestion.category}
        badgeLabel="شيخ الحارة"
      />

      {/* Actions */}
      <div className="mt-8 flex w-full flex-col gap-3">
        <Button
          onClick={handleNext}
          disabled={isFlipped}
          className="w-full gap-2"
          size="lg"
        >
          <span>سؤال تاني</span>
          <RefreshCw className="size-4" />
        </Button>

        <Button
          variant="outline"
          onClick={onReset}
          className="w-full gap-2"
          size="lg"
        >
          <span>ابدأ من جديد</span>
          <RotateCcw className="size-4" />
        </Button>
      </div>
    </div>
  )
}
