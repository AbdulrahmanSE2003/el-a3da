import { useRef, useState } from "react"
import { ThumbsUp, ThumbsDown, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSound } from "@/lib/sounds"
import type { PartyPlayer } from "@/store/party-store"

interface VotingPhaseProps {
  players: PartyPlayer[]
  seller: PartyPlayer
  topic: string
  onComplete: (result: { convinced: number; unconvinced: number }) => void
}

export function VotingPhase({
  players,
  seller,
  topic,
  onComplete,
}: VotingPhaseProps) {
  const voters = players.filter((p) => p.id !== seller.id)
  const { play } = useSound()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [votes, setVotes] = useState({ convinced: 0, unconvinced: 0 })
  // Indexes of the voters that already cast a vote. Unlike a boolean lock
  // released by an effect, this blocks any repeat click for the current
  // voter immediately, and never drops clicks for the next voter.
  const votedRef = useRef<Set<number>>(new Set())

  const currentVoter = voters[currentIndex]

  const castVote = (convinced: boolean) => {
    if (votedRef.current.has(currentIndex)) return

    votedRef.current.add(currentIndex)
    play("uiClick")

    const nextConvinced = votes.convinced + (convinced ? 1 : 0)
    const nextUnconvinced = votes.unconvinced + (convinced ? 0 : 1)

    setVotes({ convinced: nextConvinced, unconvinced: nextUnconvinced })

    if (currentIndex + 1 >= voters.length) {
      onComplete({ convinced: nextConvinced, unconvinced: nextUnconvinced })
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  if (!currentVoter) {
    return (
      <div className="flex flex-1 items-center justify-center px-6">
        <p className="text-xl font-bold text-ink">مفيش لاعبين للتصويت!</p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-copper/10">
          <Users size={25} className="text-copper" />
        </div>

        <h2 className="mt-5 text-2xl font-black text-ink">وقت الحكم! ⚖️</h2>

        <p className="mt-2 text-sm text-ink-soft/60">هل قدر يقنعكم؟</p>
      </div>

      {/* Presenter */}
      <div className="mt-7 rounded border-2 border-ink bg-paper-warm p-5">
        <p className="text-xs font-bold text-ink-soft/60">المتحدث</p>

        <p className="mt-2 text-xl font-extrabold text-ink">{seller.name}</p>

        <div className="my-4 h-px bg-ink/10" />

        <p className="text-xs font-bold text-ink-soft/60">
          كان بيحاول يقنعكم إن...
        </p>

        <p className="mt-3 text-lg leading-8 font-bold text-ink">{topic}</p>
      </div>

      {/* Current voter */}
      <div className="mt-6 flex flex-1 flex-col items-center justify-center">
        <p className="text-xs font-bold text-ink-soft/60">دلوقتي دور</p>

        <p className="mt-2 text-3xl font-black text-ink">{currentVoter.name}</p>

        <p className="mt-3 text-sm text-ink-soft/60">
          {currentIndex + 1} من {voters.length}
        </p>

        <div className="mt-3 mb-6 flex w-full flex-col gap-3">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => castVote(true)}
            className="w-full gap-2"
          >
            <ThumbsUp size={19} />
            <span className="font-extrabold">اقتنعت!</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => castVote(false)}
            className="w-full gap-2"
          >
            <ThumbsDown size={19} />
            <span className="font-extrabold">مش مقتنع خالص</span>
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="flex justify-between">
        <span className="text-xs text-ink-soft/60">الأصوات المسجلة</span>

        <span className="text-xs font-bold text-ink">
          {votes.convinced + votes.unconvinced} / {voters.length}
        </span>
      </div>
    </div>
  )
}
