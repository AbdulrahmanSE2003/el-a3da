import Image, { type StaticImageData } from "next/image"

import { cn } from "@/lib/utils"

type ArtSlotProps = {
  /** Short kebab-case id of the illustration slot, e.g. "changelog-friends". */
  slot: string
  alt: string
  /** Drop a brand illustration here. When omitted a loud TODO block renders. */
  src?: StaticImageData | string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
  unoptimized?: boolean
}

/**
 * Illustration frame with a built-in missing-art fallback.
 *
 * The fallback is intentionally loud (magenta / lime, dashed, labelled) so a
 * missing brand illustration is impossible to miss during review. Replace the
 * block by passing `src` — no other change needed.
 */
export function ArtSlot({
  slot,
  alt,
  src,
  className,
  imageClassName,
  priority,
  sizes,
  unoptimized,
}: ArtSlotProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[1.75rem]",
        !src && "border-4 border-dashed border-lime-300",
        className
      )}
      data-art-slot={slot}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 768px) 100vw, 40vw"}
          unoptimized={unoptimized}
          className={cn("object-contain", imageClassName)}
        />
      ) : (
        <MissingArt slot={slot} alt={alt} />
      )}
    </div>
  )
}

export function MissingArt({ slot, alt }: { slot: string; alt: string }) {
  return (
    <div className="relative flex size-full min-h-44 flex-col items-center justify-center gap-2 overflow-hidden bg-fuchsia-600 p-5 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(45deg,#a3e635_0_12px,transparent_12px_24px)]"
      />
      <span className="relative rounded-full bg-lime-300 px-2.5 py-1 font-mono text-[10px] font-black tracking-[0.2em] text-black uppercase">
        missing art
      </span>
      <span className="relative font-mono text-xs font-black text-white">
        {slot}
      </span>
      <span className="relative max-w-52 text-[11px] leading-5 font-bold text-lime-100">
        {alt}
      </span>
      <span className="relative rounded bg-black/40 px-2 py-1 font-mono text-[10px] font-bold text-lime-200">
        استبدل الصورة دي
      </span>
    </div>
  )
}
