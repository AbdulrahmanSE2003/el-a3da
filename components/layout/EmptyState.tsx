"use client"

import Link from "next/link"
import { HomeIcon, RefreshCwIcon } from "lucide-react"
import Image from "next/image"
import { Qa3daHeader } from "@/features/marketing/layout/Qa3daHeader"

interface ErrorStateProps {
  illustrationSrc?: string
  title?: string
  message?: string
  homeHref?: string
  onHomeClick?: () => void
  onRetry?: () => void
  retryLabel?: string
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-6 sm:text-base"

export function ErrorState({
  illustrationSrc = "/images/qa3da/error-state.png",
  title = "حصلت مشكلة!",
  message = "حاول تاني بعد شوية، أو ارجع للرئيسية.",
  homeHref = "/",
  onHomeClick,
  onRetry,
  retryLabel = "حاول تاني",
}: ErrorStateProps) {
  return (
    <section
      role="alert"
      aria-live="assertive"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-rose-gold"
    >
      <Qa3daHeader homeHref={homeHref} onHomeClick={onHomeClick} />

      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 pt-2 pb-24 text-center sm:px-6 sm:pb-28">
        <Image
          src={illustrationSrc}
          alt="حدث خطأ"
          className="mb-6 w-full max-w-[320px] object-contain select-none sm:mb-8 sm:max-w-[410px]"
        />

        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed font-medium text-ink-soft sm:text-base">
          {message}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={`${buttonBase} bg-primary text-primary-foreground hover:bg-ink-soft`}
            >
              <RefreshCwIcon className="h-4 w-4" />
              <span>{retryLabel}</span>
            </button>
          )}

          <Link
            href={homeHref}
            onClick={onHomeClick}
            className={`${buttonBase} border border-border bg-card text-foreground hover:bg-secondary`}
          >
            <HomeIcon className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </main>
    </section>
  )
}
