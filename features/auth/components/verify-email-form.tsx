"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { usePlayerSession } from "@/lib/auth/client"
import { playerSignInHref, safePlayerRedirect } from "../lib/redirects"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatePanel, StateLinkButton } from "@/components/ui/state-panel"
import { useEmailVerification } from "../hooks/use-email-verification"
import { VerificationCodeInput } from "./verification-code-input"

export function VerifyEmailForm() {
  const params = useSearchParams()
  return <VerifyForm key={params.toString()} token={params.get("token")} email={params.get("email") || ""} />
}

function VerifyForm({ token, email }: { token: string | null; email: string }) {
  const params = useSearchParams()
  const redirectTo = safePlayerRedirect(params.get("redirectTo"))
  const signInHref = playerSignInHref(redirectTo)
  const { status } = usePlayerSession()
  const { success, pending, error, sendFailed, handleCodeSubmit, handleResend, resendCooldown } =
    useEmailVerification(token, email, params.get("delivery"))

  if (success) {
    return (
      <StatePanel icon={Mail} title="تم التحقق بنجاح!" description="بريدك الإلكتروني تم التحقق منه." tone="copper">
        {status === "authenticated"
          ? <StateLinkButton href={redirectTo}>متابعة</StateLinkButton>
          : <StateLinkButton href={signInHref}>تسجيل الدخول</StateLinkButton>}
      </StatePanel>
    )
  }

  if (!email) {
    return pending
      ? <p role="status">جاري التحقق...</p>
      : <p role="alert" className="text-danger-brand">{error || "ارجع لتسجيل الدخول لطلب كود التحقق"}</p>
  }

  return (
    <form onSubmit={handleCodeSubmit} className="flex flex-col gap-4">
      <h1 className="text-center text-2xl font-black">تحقق من بريدك</h1>
      <p className="text-center text-sm text-ink-soft">
        أدخل كود من 6 أرقام لـ <strong className="text-ink">{email}</strong>
      </p>
      {sendFailed && !error && <p role="alert" className="text-danger-brand text-center">تعذّر إرسال الكود. جرّب إعادة الإرسال.</p>}
      {error && <p role="alert" className="text-danger-brand text-center">{error}</p>}
      <VerificationCodeInput disabled={pending} />
      <Button type="submit" disabled={pending} data-auth-pending={pending}>{pending ? "جاري التحقق..." : "تحقق"}</Button>
      <div className="text-center text-sm text-ink-soft">
        <p>لو عندك حساب بالفعل، إنشاء حساب جديد مش هيغيّر كلمة المرور.</p>
        <div className="my-2 flex justify-center gap-4 underline">
          <Link href={signInHref}>تسجيل الدخول</Link>
          <Link href="/platform/account/reset-password">نسيت كلمة المرور؟</Link>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={handleResend}
          disabled={resendCooldown > 0 || pending} data-auth-pending={pending} className="mt-1">
          {resendCooldown > 0 ? `إعادة إرسال (${resendCooldown}s)` : "إعادة إرسال الكود"}
        </Button>
      </div>
    </form>
  )
}
