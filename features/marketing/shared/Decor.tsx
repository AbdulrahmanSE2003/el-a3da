import { cn } from "@/lib/utils"

/** Soft radial gold glow used as a background blob. */
export function GoldBlob({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full bg-accent-theme/25 blur-3xl",
        className
      )}
    />
  )
}

export function RoseBlob({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full bg-rose-gold/70 blur-3xl",
        className
      )}
    />
  )
}

/** Grid of copper dots — the dotted texture from the brand illustrations. */
export function DotGrid({
  className,
  columns = 5,
  rows = 4,
}: {
  className?: string
  columns?: number
  rows?: number
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute grid gap-2.5 opacity-60",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: columns * rows }).map((_, index) => (
        <span key={index} className="size-1.5 rounded-full bg-copper/50" />
      ))}
    </div>
  )
}

/** Concentric rings used behind icon illustrations. */
export function RingStack({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <div className="absolute inset-[12%] rounded-full border border-copper/25" />
      <div className="absolute inset-[24%] rounded-full border border-copper/20" />
      <div className="absolute inset-[36%] rounded-full border border-dashed border-copper/25" />
    </div>
  )
}

/**
 * Organic section divider, same silhouette as the landing page curves.
 * Rotated 180deg so it hugs the top edge of the section it decorates.
 */
export function CurveTop({
  className,
  tone = "text-rose-gold",
}: {
  className?: string
  tone?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 -top-8 z-30 overflow-hidden sm:-top-14",
        tone,
        className
      )}
    >
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-10 w-full rotate-180 sm:h-16 lg:h-20"
      >
        <path
          fill="currentColor"
          d="M0 0 H1440 V48 C1320 55 1240 78 1100 76 C930 74 850 36 680 42 C500 48 410 92 240 88 C140 86 65 65 0 72 Z"
        />
      </svg>
    </div>
  )
}
