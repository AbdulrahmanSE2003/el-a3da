import { useEffect } from "react"
import confetti from "canvas-confetti"

export function Confetti({ duration = 4200 }: { duration?: number }) {
  useEffect(() => {
    const end = Date.now() + duration
    let frame = 0

    const tick = () => {
      confetti({
        particleCount: 5,
        angle: 270,
        spread: 120,
        startVelocity: 35,
        gravity: 0.9,
        origin: { x: Math.random(), y: -0.05 },
        disableForReducedMotion: true,
      })

      if (Date.now() < end) frame = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      cancelAnimationFrame(frame)
      confetti.reset()
    }
  }, [duration])

  return null
}
