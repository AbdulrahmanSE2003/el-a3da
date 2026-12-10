"use client"

import Image, { type ImageProps } from "next/image"
import type { ReactNode } from "react"
import emptyIllu from "@/public/images/illustrations/empty.png"
import { Qa3daHeader } from "@/features/marketing/layout/Qa3daHeader"
import { cn } from "@/lib/utils"

interface EmptyViewProps {
  illustrationSrc?: ImageProps["src"]
  imageAlt?: string
  title: string
  message?: string
  actions?: ReactNode
  role?: "alert" | "status"
  className?: string
  homeHref?: string
  onHomeClick?: () => void
  showHeader?: boolean
}

export function EmptyView({
  illustrationSrc = emptyIllu,
  imageAlt = "",
  title,
  message,
  actions,
  role = "status",
  className,
  homeHref = "/",
  onHomeClick,
  showHeader = true,
}: EmptyViewProps) {
  return (
    <section
      role={role}
      aria-live={role === "alert" ? "assertive" : "polite"}
      className={cn(
        "relative flex min-h-dvh w-full flex-col overflow-x-clip bg-rose-gold",
        className
      )}
    >
      {showHeader && (
        <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />
      )}

      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        {illustrationSrc && (
          <Image
            src={illustrationSrc}
            alt={imageAlt}
            aria-hidden={!imageAlt}
            priority
            className="mb-6 w-full max-w-[320px] object-contain select-none sm:mb-8 sm:max-w-102.5"
          />
        )}

        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>

        {message && (
          <p className="mt-2.5 max-w-md text-sm leading-relaxed font-medium text-ink-soft sm:text-base">
            {message}
          </p>
        )}

        {actions && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            {actions}
          </div>
        )}
      </main>
    </section>
  )
}
