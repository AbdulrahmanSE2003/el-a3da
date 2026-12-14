"use client"

import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { createContentDeck } from "@/lib/create-content-deck"
import { useContentSet } from "@/lib/content/use-content-set"
import Qa3daCard from "@/components/ui/Qa3daCard"

const TopicsArea = () => {
  const { snapshot, ready } = useContentSet("topics")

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
    <section className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center px-6 pt-2">
      {/* Section Heading */}
      <div className="mb-6 flex flex-col items-center">
        <h1 className="mb-1 text-center text-2xl font-bold text-ink-glow">
          مواضيع وحوارات
        </h1>
        <p className="text-center text-sm leading-5 font-medium text-ink-soft/80">
          &ldquo;افتح موضوع... وخلي القعدة تبدأ&rdquo;
        </p>
      </div>

      {/* Card */}
      <Qa3daCard
        isFlipped={isFlipped}
        text={currentTopic.text}
        id={currentTopic.id}
        category={currentTopic.category}
      />

      {/* Action Button */}
      <Button
        className="mt-auto w-full gap-2"
        size="lg"
        onClick={handleNext}
        disabled={isFlipped}
      >
        <span>موضوع تاني</span>
        <RefreshCw className="size-4" />
      </Button>
    </section>
  )
}

export default TopicsArea
