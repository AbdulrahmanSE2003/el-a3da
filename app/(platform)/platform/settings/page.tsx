import type { Metadata } from "next"
import { SettingsContent } from "@/features/settings/components/settings-content"
import RootHeader from "@/components/layout/RootHeader"
import HomeBottomNav from "@/components/layout/HomeBottomNav"
import BackgroundAtmosphere from "@/components/atmosphere/BackgroundAtmosphere"
import GridPattern from "@/components/atmosphere/GridPattern"

export const metadata: Metadata = {
  title: "الإعدادات — القعدة",
  description: "إعدادات المظهر والثيم في تطبيق القعدة.",
}

export default function SettingsPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-paper text-ink">
      <GridPattern />
      <BackgroundAtmosphere />
      <RootHeader label="الأعدادات" subtitle="التفضيلات والحساب" />
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col px-5 pb-24">
        <div className="mt-5 mb-8 flex flex-col gap-2">
          <p className="text-xs font-black tracking-[0.25em] text-copper uppercase">
            SETTINGS
          </p>
          <h1 className="text-3xl font-black tracking-tight">الإعدادات</h1>
          <p className="text-sm leading-relaxed font-medium text-ink-soft">
            ظبّط تفضيلاتك في القعدة بالشكل اللي يريحك.
          </p>
        </div>

        <SettingsContent />
      </div>
      <HomeBottomNav />
    </main>
  )
}
