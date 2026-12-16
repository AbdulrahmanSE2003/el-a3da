"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ShieldCheck, UserCheck } from "lucide-react"

import { revealNextPlayer } from "@/games/amir-el-zalam"
import type { AmirGameState } from "@/games/amir-el-zalam/types"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useOptionalSound } from "@/lib/sounds"

type Role = AmirGameState["players"][number]["role"]

interface RoleRevealProps {
  game: AmirGameState
  onChange: (game: AmirGameState) => void
  /** Optional map of role -> card image URL/path */
  roleImages?: Record<Role, string>
  /** Optional back/cover card image URL/path */
  coverImage?: string
}

const DEFAULT_ROLE_IMAGES: Record<Role, string> = {
  mafia: "/images/cards/mafia.png",
  police: "/images/cards/police.png",
  doctor: "/images/cards/doctor.png",
  civilian: "/images/cards/civilian.png",
}

const DEFAULT_COVER_IMAGE = "/images/cards/reveal.png"

const ROLE_LABELS: Record<Role, string> = {
  mafia: "مافيا",
  police: "ظابط",
  doctor: "دكتور",
  civilian: "صالح",
}

// Slightly shorter than the 500ms flip so the player name & state swap right as the back face is settling
const FLIP_SWAP_DELAY_MS = 320

const RoleReveal = ({
  game,
  onChange,
  roleImages = DEFAULT_ROLE_IMAGES,
  coverImage = DEFAULT_COVER_IMAGE,
}: RoleRevealProps) => {
  const [isIdentityConfirmed, setIsIdentityConfirmed] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const [hasSeenOnce, setHasSeenOnce] = useState(false)
  const [isAdvancing, setIsAdvancing] = useState(false)

  const sound = useOptionalSound()
  const timeoutRef = useRef<number | null>(null)
  const latestGameRef = useRef(game)
  const latestOnChangeRef = useRef(onChange)

  latestGameRef.current = game
  latestOnChangeRef.current = onChange

  const player = game.players[game.currentRevealIndex]

  useEffect(() => {
    setIsIdentityConfirmed(false)
    setFlipped(false)
    setHasSeenOnce(false)
    setIsAdvancing(false)
  }, [game.currentRevealIndex])

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  if (!player) {
    return null
  }

  const roleLabel = ROLE_LABELS[player.role]
  const frontImageSrc = roleImages[player.role]
  const isLastPlayer = game.currentRevealIndex >= game.players.length - 1

  const handleConfirmIdentity = () => {
    if (isAdvancing || isIdentityConfirmed) return
    sound?.play("uiClick")
    setIsIdentityConfirmed(true)
  }

  const revealCard = () => {
    if (!isIdentityConfirmed || isAdvancing) return
    setFlipped(true)
    sound?.play("flip")
    setHasSeenOnce(true)
  }

  const hideCard = () => {
    if (!isIdentityConfirmed || isAdvancing) return
    sound?.play("flip")
    setFlipped(false)
  }

  const handleNext = () => {
    if (isAdvancing) return

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    setIsAdvancing(true)
    setHasSeenOnce(false)

    if (flipped) {
      sound?.play("flip")
      setFlipped(false)
    }

    timeoutRef.current = window.setTimeout(
      () => {
        timeoutRef.current = null
        setIsIdentityConfirmed(false)
        latestOnChangeRef.current(revealNextPlayer(latestGameRef.current))
        setIsAdvancing(false)
      },
      flipped ? FLIP_SWAP_DELAY_MS : 120
    )
  }

  return (
    <section className="flex w-full flex-col gap-5">
      {/* Header */}
      <div className="border-b border-ink/10 pb-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-copper">
            ROLE REVEAL
          </span>
          <span className="rounded-full border border-ink/15 bg-paper-warm px-2.5 py-0.5 font-mono text-xs font-bold text-ink tabular-nums">
            {`${game.currentRevealIndex + 1} / ${game.players.length}`}
          </span>
        </div>

        <div className="mt-3">
          <p className="text-xs font-semibold text-ink-soft">
            {isIdentityConfirmed ? "دورك يا" : "تأكيد هوية اللاعب"}
          </p>
          <h1 className="mt-1.5 text-3xl font-black tracking-tight text-ink">
            {isIdentityConfirmed
              ? `اضغط لكشف الكارت يا ${player.name}`
              : player.name}
          </h1>
        </div>

        {/* Step Progress Bar */}
        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {game.players.map((p, idx) => (
            <span
              key={p.id ?? idx}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-200",
                idx < game.currentRevealIndex
                  ? "bg-copper"
                  : idx === game.currentRevealIndex
                    ? "bg-ink"
                    : "bg-ink/15"
              )}
            />
          ))}
        </div>
      </div>

      {/* Stage: Identity Gate vs. 3D Flip Card */}
      {!isIdentityConfirmed ? (
        <div className="mx-auto aspect-3/4 w-full max-w-[350px]">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl bg-ink" />
            <div className="relative flex h-full w-full flex-col items-center justify-between rounded-2xl border-2 border-ink bg-paper-warm p-6">
              <div className="flex items-center gap-1.5 rounded-full border border-copper/40 bg-copper/15 px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-copper" />
                <span className="text-xs font-extrabold text-copper">
                  دور سري
                </span>
              </div>

              <div className="flex w-full flex-col items-center gap-2.5">
                <p className="text-center text-xs font-bold text-ink-soft">
                  الجهاز الآن مع مين؟
                </p>
                <p className="w-full truncate text-center text-3xl font-black tracking-tight text-ink">
                  {player.name}
                </p>
                <p className="max-w-[240px] text-center text-xs leading-5 font-medium text-ink-soft">
                  تأكد إن مفيش حد بيبص على الشاشة قبل ما تأكد إنك {player.name}.
                </p>
              </div>

              <Button
                type="button"
                onClick={handleConfirmIdentity}
                disabled={isAdvancing}
                className="w-full gap-2 rounded-xl py-4 font-extrabold"
              >
                <UserCheck className="h-4 w-4" />
                <span>{`أنا ${player.name} — أظهر الكارت`}</span>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[350px] [perspective:1100px]">
          <div
            role="button"
            tabIndex={0}
            onClick={() => (flipped ? hideCard() : revealCard())}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                flipped ? hideCard() : revealCard()
              }
            }}
            aria-label={
              flipped
                ? `إخفاء كارت ${player.name}`
                : `كشف كارت الدور لـ ${player.name}`
            }
            className={cn(
              "relative aspect-3/4 w-full cursor-pointer rounded-2xl transition-transform duration-500 will-change-transform [transform-style:preserve-3d]",
              flipped && "[transform:rotateY(180deg)]"
            )}
          >
            {/* Cover / Back Face */}
            <div className="absolute inset-0 overflow-hidden rounded-[14px] [backface-visibility:hidden]">
              <Image
                fill
                src={coverImage}
                alt="غلاف كارت الدور"
                className="h-full w-full object-cover select-none"
                draggable={false}
              />
            </div>

            {/* Revealed Role Image Face */}
            <div className="absolute inset-0 [transform:rotateY(180deg)] overflow-hidden rounded-[14px] [backface-visibility:hidden]">
              <Image
                fill
                src={frontImageSrc}
                alt={`كارت دور ${roleLabel}`}
                className="h-full w-full object-cover select-none"
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}

      {/* Next Player Control */}
      <div className="flex flex-col gap-2.5">
        {isIdentityConfirmed && hasSeenOnce && !isAdvancing && (
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={handleNext}
            disabled={isAdvancing}
            className="w-full font-extrabold"
          >
            {isLastPlayer ? "يلا نبدأ الجولة" : "تمام — اللاعب اللي بعدي"}
          </Button>
        )}
      </div>
    </section>
  )
}

export default RoleReveal
