import { Suspense } from "react"
import Header from "@/components/layout/Header"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"
import { SignInContent } from "@/features/auth/components/sign-in-content"

export default function SignInPage() {
  return (
    <main className="relative overflow-hidden bg-paper px-5 pb-24 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col">
        <Header stamp="SIGN IN" href="/platform/account" linkText="حسابك" />

        <Suspense fallback={null}>
          <SignInContent />
        </Suspense>

        <HomeBottomNav />
      </div>
    </main>
  )
}
