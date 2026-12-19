import { AccountContent } from "@/features/auth/components/account-content"
import Header from "@/components/layout/Header"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"

export default function AccountPage() {
  return (
    <main className="relative overflow-hidden bg-paper px-5 pb-24 text-ink">
      <GridPattern />
      <BackgroundAtmosphere />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col">
        <Header stamp="ACCOUNT" href="/platform" linkText="الرئيسية" />

        <AccountContent />
        <HomeBottomNav />
      </div>
    </main>
  )
}
