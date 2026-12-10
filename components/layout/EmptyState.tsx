import Image, { type ImageProps } from "next/image"
import type { ReactNode } from "react"
import emptyIllu from "@/public/images/illustrations/empty.png"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  illustrationSrc?: ImageProps["src"]
  imageAlt?: string
  title: string
  message?: string
  actions?: ReactNode
  className?: string
  illustrationClassName?: string
}

export default function EmptyState({
  illustrationSrc = emptyIllu,
  imageAlt = "",
  title = "مفيش حاجة هنا!",
  message = "مفيش حاجة هنا دلوقتي ، حاول تاني بعدين...",
  actions,
  className,
  illustrationClassName,
}: EmptyStateProps) {
  return (
    <section
      role="status"
      className={cn(
        "relative flex min-h-[60vh] w-full flex-col items-center justify-center px-4 py-10 text-center",
        className
      )}
    >
      {illustrationSrc && (
        <Image
          src={illustrationSrc}
          alt={imageAlt}
          aria-hidden={!imageAlt}
          className={cn(
            "mb-6 w-full max-w-[320px] object-contain select-none sm:mb-8",
            illustrationClassName
          )}
        />
      )}

      <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>

      {message && (
        <p className="mt-2.5 max-w-md text-sm leading-relaxed font-medium text-ink-soft sm:text-base">
          {message}
        </p>
      )}

      {actions && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {actions}
        </div>
      )}
    </section>
  )
}
