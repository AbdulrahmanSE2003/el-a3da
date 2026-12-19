import { Suspense, type ReactNode } from "react"
import Link from "next/link"
import Header from "@/components/layout/Header"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"

export function RecoveryLayout({ stamp, children }: { stamp: "RESET" | "VERIFY"; children: ReactNode }) {
  return (
    <main className="relative overflow-hidden bg-paper px-5 pb-24 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col">
        <Header stamp={stamp} href="/platform/account/sign-in" linkText="رجوع" />
        <div className="mt-8 flex flex-col gap-6">
          <Suspense fallback={<p role="status">جاري التحميل...</p>}>{children}</Suspense>
          <Link href="/platform" className="text-center text-sm font-medium text-ink-soft underline mt-4 block">
            كمل اللعب كضيف
          </Link>
        </div>
        <HomeBottomNav />
      </div>
    </main>
  )
}
