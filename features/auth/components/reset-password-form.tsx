"use client"

import { useSearchParams } from "next/navigation"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Label } from "@/components/ui/label"
import { StatePanel, StateLinkButton } from "@/components/ui/state-panel"
import { useResetPassword } from "../hooks/use-reset-password"
import { VerificationCodeInput } from "./verification-code-input"

export function ResetPasswordForm() {
  const token = useSearchParams().get("token")
  return <ResetForm key={token} token={token} />
}

function ResetForm({ token }: { token: string | null }) {
  const { email, pending, error, success, handleRequestReset, handleReset } = useResetPassword(token)

  if (success) {
    return (
      <StatePanel icon={Lock} title="تم إعادة تعيين كلمة المرور!" description="تقدر دلوقتي تدخل بكلمة المرور الجديدة." tone="copper">
        <StateLinkButton href="/platform/account/sign-in">تسجيل الدخول</StateLinkButton>
      </StatePanel>
    )
  }

  if (!token && !email) {
    return (
      <form key="request" onSubmit={handleRequestReset} className="flex flex-col gap-4">
        <h1 className="text-center text-2xl font-black">إعادة تعيين كلمة المرور</h1>
        <p className="text-center text-sm text-ink-soft">أدخل بريدك الإلكتروني وهنبعتلك كود لإعادة تعيين كلمة المرور</p>
        {error && <p role="alert" className="text-danger-brand text-center">{error}</p>}
        <div>
          <Label htmlFor="reset-email">البريد الإلكتروني</Label>
          <Input id="reset-email" name="email" type="email" autoComplete="username" dir="ltr"
            required autoFocus disabled={pending} className="text-start" placeholder="you@example.com" />
        </div>
        <Button type="submit" disabled={pending} data-auth-pending={pending}>
          {pending ? "جاري الإرسال..." : "إرسال كود إعادة التعيين"}
        </Button>
      </form>
    )
  }

  return (
    <form key="reset" onSubmit={handleReset} className="flex flex-col gap-4">
      <h1 className="text-center text-2xl font-black">أدخل كلمة المرور الجديدة</h1>
      {error && <p role="alert" className="text-danger-brand text-center">{error}</p>}
      {!token && (
        <>
          <p className="text-center text-sm text-ink-soft">الكود اتبعت لـ <strong className="text-ink">{email}</strong></p>
          <VerificationCodeInput disabled={pending} />
        </>
      )}
      <div>
        <Label htmlFor="new-password">كلمة المرور الجديدة</Label>
        <PasswordInput id="new-password" name="newPassword" autoComplete="new-password"
          dir="ltr" required disabled={pending} className="text-start" placeholder="••••••••••••" />
      </div>
      <div>
        <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
        <PasswordInput id="confirm-password" name="confirmPassword" autoComplete="new-password"
          dir="ltr" required disabled={pending} className="text-start" placeholder="••••••••••••" />
      </div>
      <Button type="submit" disabled={pending} data-auth-pending={pending}>
        {pending ? "جاري إعادة التعيين..." : "إعادة تعيين كلمة المرور"}
      </Button>
    </form>
  )
}
