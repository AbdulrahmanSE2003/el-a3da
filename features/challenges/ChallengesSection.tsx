"use client"

import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { createContentDeck } from "@/lib/create-content-deck"
import { useContentSet } from "@/lib/content/use-content-set"
import Qa3daCard from "@/components/ui/Qa3daCard"

const ChallengesSection = () => {
  const [isFlipped, setIsFlipped] = useState(false)

  const { snapshot, ready } = useContentSet("challenges")
  const [deck] = useState(() => createContentDeck([...snapshot.questions]))
  const activatedRef = useRef(snapshot.version)
  const [currentChallenge, setCurrentChallenge] = useState(() => deck.next())
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!ready) return
    if (activatedRef.current === snapshot.version) return
    activatedRef.current = snapshot.version
    deck.reset([...snapshot.questions])
    setCurrentChallenge(deck.next())
  }, [ready, snapshot, deck])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleNext = () => {
    if (isFlipped) return

    setIsFlipped(true)

    timeoutRef.current = setTimeout(() => {
      const nextChallenge = deck.next()
      if (nextChallenge) {
        setCurrentChallenge(nextChallenge)
      }
      setIsFlipped(false)
    }, 1500)
  }

  if (!currentChallenge) return null

  return (
    <section
      dir="rtl"
      className="relative z-10 flex h-full w-full max-w-xl flex-col items-center p-6"
    >
      {/* Heading */}
      <div className="mb-6 flex flex-col items-center">
        <h1 className="mb-1 text-center text-2xl font-bold text-ink-glow">
          أسئلة وتحديات
        </h1>
        <p className="text-center text-sm leading-5 font-medium text-ink-soft/80">
          &ldquo;جاهز تعمل حاجة محدش متوقعها؟&rdquo;
        </p>
      </div>

      {/* Card */}
      <Qa3daCard
        isFlipped={isFlipped}
        text={currentChallenge.text}
        id={currentChallenge.id}
        category={currentChallenge.category}
      />

      {/* Action Button */}
      <Button
        onClick={handleNext}
        className="mt-auto w-full gap-2"
        size="lg"
        disabled={isFlipped}
      >
        <span>تحدي تاني</span>
        <RefreshCw className="size-4" />
      </Button>
    </section>
  )
}

export default ChallengesSection
