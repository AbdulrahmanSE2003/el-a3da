"use client"

import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import Qa3daCard from "@/components/ui/Qa3daCard"
import { createContentDeck } from "@/lib/create-content-deck"
import { useContentSet } from "@/lib/content/use-content-set"
import { useSound } from "@/lib/sounds"

const ZadArea = () => {
  const { snapshot, ready } = useContentSet("zad")
  const { play } = useSound()

  const [deck] = useState(() => createContentDeck([...snapshot.questions]))
  const activatedRef = useRef(snapshot.version)

  const [currentTopic, setCurrentTopic] = useState(() => deck.next())
  const [isFlipped, setIsFlipped] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!ready) return
    if (activatedRef.current === snapshot.version) return

    activatedRef.current = snapshot.version
    deck.reset([...snapshot.questions])
    setCurrentTopic(deck.next())
  }, [ready, snapshot, deck])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleNext = () => {
    if (isFlipped) return

    play("uiClick")
    setIsFlipped(true)

    timeoutRef.current = setTimeout(() => {
      const nextTopic = deck.next()
      if (nextTopic) {
        setCurrentTopic(nextTopic)
      }
      setIsFlipped(false)
    }, 1500)
  }

  if (!currentTopic) return null

  return (
    <section
      dir="rtl"
      className="relative z-10 my-auto flex w-full max-w-xl flex-col items-center px-6 py-3"
    >
      {/* Section Context */}
      <div className="mb-6 text-center">
        <h2 className="mb-1 text-2xl font-bold text-ink-glow">زاد القعدة 🌿</h2>
        <p className="text-sm font-medium text-ink-soft/80">
          &quot;زاد صغير... ممكن تنتفع بيه&quot;
        </p>
      </div>

      <Qa3daCard
        isFlipped={isFlipped}
        text={currentTopic.text}
        id={currentTopic.id}
        category={currentTopic.category}
        badgeLabel="زاد"
      />

      {/* Action Button */}
      <Button
        onClick={handleNext}
        disabled={isFlipped}
        className="group mt-8 w-full gap-2"
        size="lg"
      >
        <span className="text-lg">زاد تاني</span>
        <RefreshCw className="h-5 w-5 transition-transform duration-1000 ease-out group-active:rotate-360" />
      </Button>
    </section>
  )
}

export default ZadArea
