"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useAnimationControls } from "framer-motion"

import { Button } from "@/components/ui/button"
import { useOptionalSound } from "@/lib/sounds"
import type { PartyPlayer } from "@/store/party-store"

type SpinnerProps = {
  players: PartyPlayer[]
  onChoosePlayer: (player?: PartyPlayer) => void
}

const REEL_COUNT = 3
const ROW_HEIGHT = 58
const VISIBLE_ROWS = 3
const WINDOW_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS
const REEL_COPIES = 8

// Staggered stop times so reels land one after another
const REEL_DURATIONS = [1.75, 2.4, 3.05]

// Lever geometry (in px) — the arm pivots around the socket at the bottom
const LEVER_ARM_LENGTH = 118
const LEVER_KNOB_SIZE = 40
const LEVER_MAX_ANGLE = 72 // degrees at full pull
const LEVER_ANTICIPATION = -6 // degrees (slight rise before yank)

function ReelColumn({
  reelIndex,
  items,
  isSpinning,
  targetIndex,
  spinKey,
  onReelStop,
}: {
  reelIndex: number
  items: string[]
  isSpinning: boolean
  targetIndex: number
  spinKey: number
  onReelStop: () => void
}) {
  const reelControls = useAnimationControls()
  const loopLength = items.length
  const extendedItems = Array.from({ length: REEL_COPIES }, () => items).flat()

  useEffect(() => {
    if (!isSpinning || spinKey === 0 || loopLength === 0) return

    let cancelled = false
    const startOffset = -loopLength * ROW_HEIGHT
    const cycles = 3 + reelIndex
    const finalRowIndex = cycles * loopLength + targetIndex
    const finalOffset = -(finalRowIndex - 1) * ROW_HEIGHT

    const runSpin = async () => {
      reelControls.set({ y: startOffset })

      try {
        await reelControls.start({
          y: finalOffset - 14,
          transition: {
            duration: REEL_DURATIONS[reelIndex],
            ease: [0.22, 1, 0.36, 1],
          },
        })
        if (cancelled) return

        await reelControls.start({
          y: finalOffset,
          transition: {
            type: "spring",
            stiffness: 520,
            damping: 26,
            mass: 0.9,
          },
        })
        if (cancelled) return

        const normalizedIndex = (targetIndex - 1 + loopLength) % loopLength
        reelControls.set({ y: -normalizedIndex * ROW_HEIGHT })
        onReelStop()
      } catch {
        // Animation cancelled on unmount or re-spin
      }
    }

    runSpin()

    return () => {
      cancelled = true
      reelControls.stop()
    }
  }, [
    spinKey,
    isSpinning,
    reelIndex,
    targetIndex,
    loopLength,
    reelControls,
    onReelStop,
  ])

  return (
    <div
      className="relative flex-1 overflow-hidden rounded-xl border-2 border-ink bg-paper"
      style={{ height: WINDOW_HEIGHT }}
    >
      {/* Center payline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 left-0 z-10 border-y border-copper/60 bg-copper/10"
        style={{ top: ROW_HEIGHT, height: ROW_HEIGHT }}
      />

      {/* Top & bottom fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 z-20 bg-gradient-to-b from-paper via-paper/80 to-transparent"
        style={{ height: ROW_HEIGHT * 0.75 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 bg-gradient-to-t from-paper via-paper/80 to-transparent"
        style={{ height: ROW_HEIGHT * 0.75 }}
      />

      {/* Motion streaks while spinning */}
      {isSpinning && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {[0, 1, 2].map((i) => {
            const base = i * (ROW_HEIGHT * 0.75) + ROW_HEIGHT * 0.2
            return (
              <motion.div
                key={i}
                className="absolute right-1 left-1 h-[5px] rounded-full bg-paper"
                style={{ top: base }}
                initial={{ opacity: 0.55, y: -ROW_HEIGHT * 0.4 }}
                animate={{
                  opacity: [0.55, 0.15, 0.55],
                  y: [-ROW_HEIGHT * 0.4, ROW_HEIGHT * 0.4, -ROW_HEIGHT * 0.4],
                }}
                transition={{
                  duration: 0.16,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )
          })}
        </div>
      )}

      {/* Scrolling reel items */}
      <motion.div animate={reelControls} className="will-change-transform">
        {extendedItems.map((label, index) => (
          <div
            key={`${reelIndex}-${index}`}
            className="flex items-center justify-center px-1"
            style={{ height: ROW_HEIGHT }}
          >
            <span
              dir="rtl"
              className="line-clamp-1 text-center text-sm font-black text-ink"
            >
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

const Spinner = ({ players, onChoosePlayer }: SpinnerProps) => {
  const sound = useOptionalSound()

  const [isSpinning, setIsSpinning] = useState(false)
  const [spinKey, setSpinKey] = useState(0)
  const [winner, setWinner] = useState<PartyPlayer | null>(null)
  const [beaconLit, setBeaconLit] = useState(false)
  const [reelTargets, setReelTargets] = useState<number[]>([0, 0, 0])

  const leverControls = useAnimationControls()
  const knobControls = useAnimationControls()
  const rodControls = useAnimationControls()
  const cabinetControls = useAnimationControls()

  const stoppedReelsRef = useRef(0)
  const winnerIndexRef = useRef(0)
  const isMountedRef = useRef(true)
  const playersRef = useRef(players)

  const items = players.map((player) => player.name)

  useEffect(() => {
    playersRef.current = players
  }, [players])

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      sound?.stop("spin")
    }
  }, [sound])

  useEffect(() => {
    const timer = setInterval(
      () => setBeaconLit((previous) => !previous),
      isSpinning ? 140 : winner ? 400 : 650
    )
    return () => clearInterval(timer)
  }, [isSpinning, winner])

  const pullLever = useCallback(() => {
    leverControls.stop()
    knobControls.stop()
    rodControls.stop()

    leverControls.set({ rotate: 0 })
    knobControls.set({ scaleX: 1, scaleY: 1 })
    rodControls.set({ scaleY: 1 })

    void leverControls.start({
      rotate: [0, LEVER_ANTICIPATION, LEVER_MAX_ANGLE, 0],
      transition: {
        duration: 0.85,
        times: [0, 0.1, 0.42, 1],
        ease: ["easeOut", "easeIn", "easeOut"],
      },
    })

    void rodControls.start({
      scaleY: [1, 1.03, 1.06, 1],
      transition: {
        duration: 0.85,
        times: [0, 0.1, 0.42, 1],
        ease: "easeOut",
      },
    })

    void knobControls.start({
      scaleX: [1, 1, 1.12, 1],
      scaleY: [1, 1, 0.82, 1],
      transition: {
        duration: 0.55,
        delay: 0.25,
        times: [0, 0.35, 0.55, 1],
        ease: "easeOut",
      },
    })
  }, [leverControls, knobControls, rodControls])

  const shakeMachine = useCallback(() => {
    cabinetControls.stop()
    cabinetControls.set({ x: 0 })

    void cabinetControls.start({
      x: [0, 3, -2, 1.5, 0],
      transition: {
        duration: 0.28,
        ease: "easeOut",
      },
    })
  }, [cabinetControls])

  const spin = useCallback(() => {
    if (isSpinning || playersRef.current.length === 0) return

    const selectedIndex = Math.floor(Math.random() * playersRef.current.length)

    winnerIndexRef.current = selectedIndex
    stoppedReelsRef.current = 0

    setWinner(null)
    setReelTargets([selectedIndex, selectedIndex, selectedIndex])
    setIsSpinning(true)
    setSpinKey((previous) => previous + 1)

    pullLever()
    shakeMachine()
    sound?.play("spin")
  }, [isSpinning, pullLever, shakeMachine, sound])

  const handleReelStop = useCallback(() => {
    if (stoppedReelsRef.current >= REEL_COUNT) return

    stoppedReelsRef.current += 1
    if (stoppedReelsRef.current !== REEL_COUNT) return

    sound?.stop("spin")
    if (!isMountedRef.current) return

    const selectedPlayer = playersRef.current[winnerIndexRef.current]

    setIsSpinning(false)
    setWinner(selectedPlayer ?? null)

    if (selectedPlayer) {
      onChoosePlayer(selectedPlayer)
    }
  }, [onChoosePlayer, sound])

  if (players.length === 0) return null

  return (
    <div className="flex h-full w-full flex-col justify-between gap-6">
      <div className="flex w-full flex-col items-center">
        {/* Header */}
        <div className="mb-4 flex flex-col items-center gap-1 text-center">
          <span className="text-xs font-bold tracking-widest text-ink">
            THE PLAYER MACHINE
          </span>
          <h2 className="text-2xl font-black text-ink">مين عليه الدور؟</h2>
          <p className="text-sm text-muted-foreground">
            اسحب الذراع وسيتم اختيار لاعب عشوائي
          </p>
        </div>

        {/* Horizontal Beacon */}
        <div className="flex w-fit flex-row items-end justify-center gap-4 rounded-t-2xl border-2 border-b-0 border-ink bg-paper-warm px-7 pt-3 pb-2 shadow-[3px_3px_0_var(--color-paper-warm)]">
          {[0, 1, 2].map((index) => {
            const active = isSpinning
              ? beaconLit === (index % 2 === 0)
              : beaconLit || !!winner
            return (
              <div key={index} className="flex shrink-0 flex-col items-center">
                <div
                  className={`${
                    index === 1 ? "h-7 w-7" : "h-5 w-5"
                  } rounded-full border-2 border-ink transition-colors duration-100 ${
                    active ? "bg-destructive" : "bg-destructive/30"
                  }`}
                />
                <div className="mt-0.5 h-1.5 w-7 rounded-sm bg-ink" />
              </div>
            )
          })}
        </div>

        {/* Cabinet + Lever */}
        <div className="flex w-full flex-row items-stretch">
          {/* Cabinet */}
          <motion.div
            animate={cabinetControls}
            className="flex-1 rounded-2xl border-2 border-ink bg-paper-warm p-3 shadow-[3px_3px_0_var(--color-paper-warm)]"
          >
            <div className="flex flex-row gap-2">
              {Array.from({ length: REEL_COUNT }).map((_, index) => (
                <ReelColumn
                  key={index}
                  reelIndex={index}
                  items={items}
                  isSpinning={isSpinning}
                  targetIndex={reelTargets[index]}
                  spinKey={spinKey}
                  onReelStop={handleReelStop}
                />
              ))}
            </div>

            <AnimatePresence>
              {winner && !isSpinning && (
                <motion.div
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="mt-3 flex items-center justify-center rounded-lg border-2 border-copper bg-copper/15 px-3 py-2"
                >
                  <span dir="rtl" className="text-sm font-black text-copper">
                    الفائز: {winner.name}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Lever — right side of cabinet */}
          <div className="ml-2 flex w-14 shrink-0 flex-col items-center justify-end">
            <div
              className="relative flex w-14 flex-col items-center rounded-r-2xl border-2 border-ink bg-paper-warm pt-4 pb-2 shadow-[3px_3px_0_var(--color-paper-warm)]"
              style={{ height: LEVER_ARM_LENGTH + 60 }}
            >
              {/* Slot the arm swings through */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-10 left-1/2 w-3 -translate-x-1/2 rounded-full bg-ink/10"
              />

              {/* Pivot socket */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-1/2 z-20 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink bg-paper"
              >
                <div className="h-2.5 w-2.5 rounded-full bg-ink" />
              </div>

              {/* Arm + Knob pivoting from bottom socket */}
              <motion.div
                animate={leverControls}
                className="pointer-events-none absolute flex flex-col items-center"
                style={{
                  left: "50%",
                  bottom: 8 + 12,
                  width: LEVER_KNOB_SIZE,
                  marginLeft: -LEVER_KNOB_SIZE / 2,
                  height: LEVER_ARM_LENGTH + LEVER_KNOB_SIZE / 2,
                  transformOrigin: "50% 100%",
                }}
              >
                <button
                  type="button"
                  onClick={spin}
                  disabled={isSpinning}
                  aria-label="اسحب الذراع"
                  title="اسحب الذراع"
                  className={`pointer-events-auto flex items-center justify-center transition-opacity ${
                    isSpinning
                      ? "cursor-not-allowed opacity-55"
                      : "cursor-pointer"
                  }`}
                >
                  <motion.div
                    animate={knobControls}
                    className="flex items-center justify-center rounded-full border-2 border-ink bg-destructive shadow-md"
                    style={{
                      width: LEVER_KNOB_SIZE,
                      height: LEVER_KNOB_SIZE,
                    }}
                  >
                    <div className="h-3.5 w-3.5 rounded-full bg-paper/50" />
                  </motion.div>
                </button>

                <motion.div
                  animate={rodControls}
                  className="mt-0.5 w-2.5 rounded-full bg-ink"
                  style={{
                    height: LEVER_ARM_LENGTH - LEVER_KNOB_SIZE / 2,
                    transformOrigin: "50% 100%",
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="flex flex-col gap-3">
        <Button
          type="button"
          onClick={spin}
          disabled={isSpinning}
          className="w-full"
          size="lg"
        >
          <span className="text-base font-bold">
            {isSpinning ? "بيتم الاختيار..." : "لف العجلة"}
          </span>
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          {isSpinning
            ? "استنى لما الماكينة توقف"
            : "كل لاعب عنده نفس فرصة الاختيار"}
        </p>
      </div>
    </div>
  )
}

export default Spinner
