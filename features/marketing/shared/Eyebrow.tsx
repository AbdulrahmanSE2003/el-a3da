import { cn } from "@/lib/utils"

/** Small mono eyebrow pill used at the top of every marketing section. */
export function Eyebrow({
  children,
  className,
  dot = true,
}: {
  children: React.ReactNode
  className?: string
  dot?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-copper/35 bg-copper/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-copper uppercase",
        className
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-copper" />}
      {children}
    </span>
  )
}
