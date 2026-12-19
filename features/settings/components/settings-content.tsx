"use client"

import { usePlayerSession } from "@/lib/auth/client"
import { useSignOut } from "@/features/auth/hooks/use-sign-out"
import Link from "next/link"
import { playerSignInHref } from "@/features/auth/lib/redirects"
import { AppearanceSection } from "./appearance-section"
import packageJson from "@/package.json"
import GeneralSettings from "./GeneralSetting"
import { SoundSetting } from "./SoundSetting"
import { AboutDialog } from "@/components/ui/about-dialog"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export function SettingsContent() {
  const authState = usePlayerSession()
  const isGuest = authState.status === "guest"
  const version = packageJson.version
  const { signOut, pending, error } = useSignOut()

  return (
    <div className="flex flex-col gap-6">
      {/* Account Section */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-black">الحساب</h2>
        {isGuest ? (
          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            <p>اختياري — اللعب شغال عادي من غير حساب، وحسابك هيفيدك في المزايا الجاية</p>
            <Button asChild variant="outline" className="w-full">
              <Link href={playerSignInHref("/platform/settings")}>
                تسجيل الدخول / إنشاء حساب
              </Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="break-all font-medium text-ink">{authState.identity.email}</p>
                <p className="text-xs text-ink-soft">مسجل دخول</p>
              </div>
              <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 text-xs font-medium text-copper">
                نشط
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" className="flex-1">
                <Link href="/platform/account">إدارة الحساب</Link>
              </Button>
              <Button variant="outline" disabled={pending} data-auth-pending={pending} onClick={signOut} className="flex-1 text-danger-brand border-danger-brand/30 hover:bg-danger-brand/5">
                تسجيل الخروج
              </Button>
            </div>
          </div>
        )}
      </section>
      {error && <p role="alert" className="text-sm text-danger-brand">{error}</p>}
      <Separator />

      {/* Appearance */}
      <AppearanceSection />
      <Separator />

      {/* General */}
      <GeneralSettings />
      <Separator />

      {/* Sound */}
      <section className="flex flex-col gap-3">
        <SoundSetting />
      </section>
      <Separator />

      {/* About */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-black">حكاية القعدة ☕</h2>
        </div>
        <AboutDialog version={version} />
      </section>
    </div>
  )
}
