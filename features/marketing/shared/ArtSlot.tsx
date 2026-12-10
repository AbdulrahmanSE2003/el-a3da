import Image, { type StaticImageData } from "next/image"

import { cn } from "@/lib/utils"

type IllustrationSlotProps = {
  slot: string
  alt: string
  src?: StaticImageData | string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
  unoptimized?: boolean
  aspectRatio?: string
  fit?: "contain" | "cover"
}

export function IllustrationSlot({
  slot,
  alt,
  src,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 40vw",
  unoptimized = false,
  aspectRatio,
  fit = "contain",
}: IllustrationSlotProps) {
  return (
    <div
      data-art-slot={slot}
      data-missing={!src || undefined}
      className={cn(
        "relative isolate overflow-hidden rounded-3xl",
        "bg-muted/40",
        className
      )}
      style={{ aspectRatio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          className={cn(
            "rounded-md transition-opacity duration-500",
            fit === "contain" ? "object-contain" : "object-cover",
            imageClassName
          )}
        />
      ) : (
        <MissingIllustration slot={slot} alt={alt} />
      )}
    </div>
  )
}

function MissingIllustration({ slot, alt }: { slot: string; alt: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative space-y-1">
        <p className="text-sm font-semibold">{slot}</p>

        <p className="mx-auto max-w-56 text-xs leading-relaxed text-muted-foreground">
          {alt}
        </p>
      </div>
    </div>
  )
}
