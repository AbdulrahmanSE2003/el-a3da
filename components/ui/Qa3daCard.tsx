"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimationControls } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useOptionalSound } from "@/lib/sounds"

export interface Qa3daCardProps {
  id: string
  text: string
  badgeLabel?: string
  category?: string
  isFlipped: boolean
  className?: string
}

const BACK_IMAGE = "/images/cards/back.png"

// Palette tuned to match the burgundy, gold, and warm parchment card back
const PALETTE = {
  parchmentOuter: "#F4E8CE",
  parchmentInner: "#FBF5E6",
  maroonDeep: "#5A1614",
  maroonRich: "#7A221E",
  goldPrimary: "#C59642",
  goldLight: "#E5C37B",
  ink: "#2A120E",
}

function ArabesqueLatticePattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id="qa3daLattice"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M22 2 L40 22 L22 42 L4 22 Z"
              fill="none"
              stroke={PALETTE.goldPrimary}
              strokeWidth="0.9"
            />
            <path
              d="M22 10 L32 22 L22 34 L12 22 Z"
              fill="none"
              stroke={PALETTE.maroonRich}
              strokeWidth="0.65"
              strokeOpacity="0.65"
            />
            <path
              d="M0 0 L10 10 M44 0 L34 10 M0 44 L10 34 M44 44 L34 34"
              stroke={PALETTE.goldPrimary}
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#qa3daLattice)" />
      </svg>
    </div>
  )
}

function CornerFiligree({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const rotation =
    position === "top-left"
      ? "rotate-0"
      : position === "top-right"
        ? "rotate-90"
        : position === "bottom-right"
          ? "rotate-180"
          : "-rotate-90"

  const placementClass =
    position === "top-left"
      ? "top-3 left-3"
      : position === "top-right"
        ? "top-3 right-3"
        : position === "bottom-right"
          ? "bottom-3 right-3"
          : "bottom-3 left-3"

  return (
    <div
      className={cn(
        "pointer-events-none absolute h-8 w-8",
        placementClass,
        rotation
      )}
    >
      <svg width="32" height="32" viewBox="0 0 32 32">
        <path
          d="M2 24 V8 C2 4.5 4.5 2 8 2 H24"
          fill="none"
          stroke={PALETTE.goldPrimary}
          strokeWidth="1.5"
        />
        <path
          d="M6 20 V10 C6 7.8 7.8 6 10 6 H20"
          fill="none"
          stroke={PALETTE.maroonRich}
          strokeWidth="1"
        />
        <path
          d="M2 2 C8 2 12 6 12 12 C6 12 2 8 2 2 Z"
          fill={PALETTE.goldLight}
          fillOpacity="0.45"
          stroke={PALETTE.goldPrimary}
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}

function OrnamentalDivider() {
  return (
    <div className="pointer-events-none flex w-36 items-center justify-center gap-2">
      <div
        style={{ backgroundColor: PALETTE.goldPrimary }}
        className="h-px flex-1 opacity-60"
      />
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path
          d="M9 1.5 L12.5 9 L9 16.5 L5.5 9 Z"
          fill={PALETTE.maroonRich}
          stroke={PALETTE.goldPrimary}
          strokeWidth="1.1"
        />
        <path d="M9 6 L11 9 L9 12 L7 9 Z" fill={PALETTE.goldLight} />
      </svg>
      <div
        style={{ backgroundColor: PALETTE.goldPrimary }}
        className="h-px flex-1 opacity-60"
      />
    </div>
  )
}

export default function Qa3daCard({
  id,
  text,
  badgeLabel = "موضوع",
  category,
  isFlipped,
  className,
}: Qa3daCardProps) {
  const sound = useOptionalSound()
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    sound?.play("flip")
  }, [isFlipped, sound])

  return (
    <div
      className={cn(
        "flex aspect-[3/4] h-fit w-full max-w-lg justify-center [perspective:1200px]",
        className
      )}
    >
      <motion.div
        className="relative h-[90%] w-[90%] [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* الوش (الكلام) */}
        <div
          style={{
            backgroundColor: PALETTE.parchmentOuter,
            borderColor: PALETTE.maroonDeep,
          }}
          className="absolute inset-0 overflow-hidden rounded-2xl border-[3px] [backface-visibility:hidden]"
        >
          {/* Outer Maroon & Gold Frame */}
          <div
            style={{
              backgroundColor: PALETTE.parchmentInner,
              borderColor: PALETTE.maroonRich,
            }}
            className="relative m-2.5 flex h-[calc(100%-1.25rem)] flex-col overflow-hidden rounded-xl border-2"
          >
            {/* Subtle Arabesque Lattice Background */}
            <ArabesqueLatticePattern />

            {/* Inner Gold Hairline Frame */}
            <div
              style={{ borderColor: PALETTE.goldPrimary }}
              className="pointer-events-none absolute inset-2 rounded-lg border opacity-75"
            />

            {/* Corner Ornaments */}
            <CornerFiligree position="top-right" />
            <CornerFiligree position="top-left" />
            <CornerFiligree position="bottom-left" />
            <CornerFiligree position="bottom-right" />

            {/* Card IDs in Top-Left & Inverted Bottom-Right */}
            <span
              style={{ color: PALETTE.maroonRich }}
              className="pointer-events-none absolute top-4 left-12 font-mono text-xs font-semibold opacity-45"
            >
              {id}
            </span>
            <span
              style={{ color: PALETTE.maroonRich }}
              className="pointer-events-none absolute right-12 bottom-4 rotate-180 font-mono text-xs font-semibold opacity-45"
            >
              {id}
            </span>

            {/* Content Container */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-between px-7 py-6">
              {/* Top Category Crest */}
              <div className="mt-2 flex flex-col items-center">
                <span
                  style={{ color: PALETTE.goldPrimary }}
                  className="mb-1.5 text-[10px] tracking-[4px]"
                >
                  ✦ ❖ ✦
                </span>

                {category ? (
                  <div
                    style={{
                      backgroundColor: PALETTE.maroonDeep,
                      borderColor: PALETTE.goldPrimary,
                    }}
                    className="rounded-full border px-4 py-1 shadow-sm"
                  >
                    <span
                      style={{ color: PALETTE.goldLight }}
                      className="text-center text-xs font-bold tracking-wide"
                    >
                      {category}
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      backgroundColor: PALETTE.parchmentOuter,
                      borderColor: PALETTE.goldPrimary,
                    }}
                    className="rounded-full border px-3.5 py-0.5"
                  >
                    <span
                      style={{ color: PALETTE.maroonRich }}
                      className="text-[11px] font-semibold"
                    >
                      الْقَعْدَةُ
                    </span>
                  </div>
                )}
              </div>

              {/* Main Card Prompt / Text */}
              <div className="my-auto flex w-full items-center justify-center px-2 py-3">
                <p
                  style={{ color: PALETTE.ink }}
                  className="line-clamp-6 text-center text-xl leading-9 font-extrabold"
                >
                  {text}
                </p>
              </div>

              {/* Bottom Badge & Ornamental Divider */}
              <div className="mb-2 flex flex-col items-center gap-1.5">
                <OrnamentalDivider />
                <div
                  style={{
                    backgroundColor: PALETTE.parchmentOuter,
                    borderColor: PALETTE.goldPrimary,
                  }}
                  className="rounded-md border px-3 py-0.5"
                >
                  <span
                    style={{ color: PALETTE.maroonDeep }}
                    className="text-xs font-bold tracking-wide"
                  >
                    {badgeLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* الضهر (الصورة) */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] overflow-hidden rounded-2xl [backface-visibility:hidden]">
          <Image
            src={BACK_IMAGE}
            alt={text}
            fill
            sizes="(max-width: 640px) 100vw, 512px"
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  )
}
