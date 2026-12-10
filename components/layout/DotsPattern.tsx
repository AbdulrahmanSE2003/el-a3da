import { cn } from "cn"

export default function DotsPattern({
  length = 12,
  grid = "grid-cols-4",
}: {
  length?: number
  grid?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-20 right-4 grid gap-2 opacity-50 sm:right-10",
        grid
      )}
    >
      {Array.from({ length }, (_, index) => (
        <span key={index} className="h-1.5 w-1.5 rounded-full bg-copper" />
      ))}
    </div>
  )
}
