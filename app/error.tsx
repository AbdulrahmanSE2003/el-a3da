"use client"

import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ reset }: ErrorProps) {
  return (
    <main className="flex h-svh items-center justify-center px-6 py-20">
      <div className="relative w-full max-w-lg text-center">
        {/* Decorative illustration */}
        <div className="relative mx-auto mb-9 flex size-28 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-rose-gold/30 blur-2xl" />

          <div className="relative flex size-24 items-center justify-center rounded-[2rem] border border-rose-gold/40 bg-card shadow-sm">
            <AlertCircle
              className="size-11 text-accent-theme"
              strokeWidth={1.5}
            />

            <span className="absolute -top-1 -left-1 size-4 rounded-full border-2 border-background bg-rose-gold" />
            <span className="absolute -right-1 -bottom-1 size-3 rounded-full bg-accent-theme" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <span className="inline-flex rounded-full border border-rose-gold/40 bg-rose-gold/10 px-4 py-1.5 text-xs font-bold text-foreground">
            حصلت حاجة مش متوقعة
          </span>

          <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            القعدة وقفت شوية!
          </h1>

          <p className="mx-auto max-w-sm text-sm leading-8 text-muted-foreground sm:text-base">
            تقريبا في مشكلة حصلت وقت تحميل الصفحة. متقلقش، جرّب تاني.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={reset}
            className="text-accent-theme-foreground gap-2 rounded-full bg-accent-theme px-6 hover:bg-accent-theme/90"
          >
            <RefreshCw className="size-4" />
            حاول تاني
          </Button>

          <Button
            asChild
            variant="outline"
            className="gap-2 rounded-full border-border px-6"
          >
            <Link href="/">
              الصفحة الرئيسية
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
