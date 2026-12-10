"use client"

import { motion } from "framer-motion"
import Image, { type StaticImageData } from "next/image"

import { cn } from "@/lib/utils"

export type MotionArtVariant =
  "float" | "sway" | "bob" | "tilt" | "pan" | "still"

// const LOOPS = {
//   float: { y: [0, -12, 0] },
//   sway: { y: [0, -9, 0], rotate: [-1.6, 1.6, -1.6] },
//   bob: { y: [0, 8, 0], rotate: [0, 2.2, 0] },
//   tilt: { rotate: [-3, 3, -3] },
//   pan: { x: ["-1.5%", "1.5%", "-1.5%"] },
//   still: undefined,
// }

type MotionArtProps = {
  src: StaticImageData | string
  alt: string
  className?: string
  imageClassName?: string
  sizes?: string
  priority?: boolean
  unoptimized?: boolean
  /** Which idle loop the illustration should run. Defaults to a gentle sway. */
  variant?: MotionArtVariant
  duration?: number
  delay?: number
  /** Viewport amount needed before the illustration reveals itself. */
  amount?: number
  objectFit?: "contain" | "cover"
  /** Set to false when the illustration sits inside an already-animated parent. */
  reveal?: boolean
}

/**
 * Brand illustration with the house motion language: reveal on scroll, then a
 * slow, endless float. Every illustration on the marketing pages goes through
 * this component so nothing ever renders completely static.
 */
export function MotionArt({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 70vw, 40vw",
  priority,
  unoptimized,
  variant = "sway",
  duration = 6,
  delay = 0,
  amount = 0.2,
  objectFit = "contain",
  reveal = true,
}: MotionArtProps) {
  return (
    <motion.div
      initial={reveal ? { opacity: 0, scale: 0.94, y: 18 } : false}
      whileInView={reveal ? { opacity: 1, scale: 1, y: 0 } : undefined}
      viewport={reveal ? { once: true, amount } : undefined}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={cn("relative", className)}
    >
      <motion.div
        transition={{
          duration,
          delay,
          repeat: variant === "still" ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative size-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          className={cn(
            objectFit === "cover" ? "object-cover" : "object-contain",
            imageClassName
          )}
        />
      </motion.div>
    </motion.div>
  )
}
