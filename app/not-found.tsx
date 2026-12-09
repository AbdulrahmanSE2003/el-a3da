import Link from "next/link"
import { ArrowLeft, Home, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="flex min-h-svh items-center justify-center px-6 py-20"
    >
      <div className="w-full max-w-lg text-center">
        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex size-36 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-accent-theme/10 blur-3xl" />

          <div className="relative flex size-28 items-center justify-center rounded-[2rem] border border-rose-gold/40 bg-card shadow-sm">
            <SearchX className="size-12 text-accent-theme" strokeWidth={1.4} />

            <span className="absolute -top-3 -right-3 rounded-xl border border-border bg-background px-3 py-1 text-xs font-black text-muted-foreground">
              404
            </span>

            <span className="absolute -bottom-2 -left-2 size-4 rounded-full border-2 border-background bg-rose-gold" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <p className="text-xs font-bold tracking-[0.25em] text-accent-theme">
            PAGE NOT FOUND
          </p>

          <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
            شكلك دخلت قعدة غلط!
          </h1>

          <p className="mx-auto max-w-sm text-sm leading-8 text-muted-foreground sm:text-base">
            الصفحة اللي بتدور عليها مش موجودة، يمكن اتنقلت أو الرابط مش صحيح.
            تعالى نرجعك للقعدة.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="text-accent-theme-foreground gap-2 rounded-full bg-accent-theme px-6 hover:bg-accent-theme/90"
          >
            <Link href="/">
              <Home className="size-4" />
              الصفحة الرئيسية
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="gap-2 rounded-full border-border px-6"
          >
            <Link href="/about">
              اعرف القعدة
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
