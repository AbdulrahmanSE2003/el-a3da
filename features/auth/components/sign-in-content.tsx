"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { GoogleSignInButton } from "./google-sign-in-button"
import { SignInForm } from "./sign-in-form"
import { useSignIn } from "../hooks/use-sign-in"

export function SignInContent() {
  const { activeTab, selectTab, pending, error, submit, googleSignIn,
    registrationEmail, requestCode, enterCode } = useSignIn()

  if (registrationEmail) {
    return (
      <section className="mt-8 flex flex-col gap-4 text-center">
        <h1 className="text-xl font-bold">راجع بريدك الإلكتروني</h1>
        <p role="status" className="text-sm text-ink-soft">
          لو عندك حساب، سجّل الدخول بكلمة المرور الحالية. لو وصلك كود تحقق، أدخله عشان تكمّل.
        </p>
        <Button disabled={pending} onClick={() => selectTab("signin")}>تسجيل الدخول</Button>
        <Button variant="outline" disabled={pending} onClick={enterCode}>إدخال كود التحقق</Button>
        <Button variant="ghost" disabled={pending} data-auth-pending={pending} onClick={requestCode}>
          {pending ? "جاري الإرسال..." : "ماوصلكش كود؟ اطلب كود تحقق"}
        </Button>
        <Link className="text-sm underline" href="/platform/account/reset-password">نسيت كلمة المرور؟</Link>
        <Button variant="link" size="sm" disabled={pending} onClick={() => selectTab("signup")}>
          تغيير البريد الإلكتروني
        </Button>
        {error && <p role="alert" className="text-danger-brand">{error}</p>}
      </section>
    )
  }

  return (
    <div className="mt-8 flex flex-col gap-6">
      {/* Tab Switcher */}
      <div className="flex border-b border-ink/10" role="tablist">
        <button
          role="tab"
          aria-selected={activeTab === "signin"}
          disabled={pending} data-auth-pending={pending}
          onClick={() => selectTab("signin")}
          className={`flex-1 py-3 text-center font-medium text-sm transition-colors border-b-2 ${
            activeTab === "signin"
              ? "border-copper text-copper"
              : "border-transparent text-ink-soft hover:text-ink"
          }`}
        >
          تسجيل الدخول
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "signup"}
          disabled={pending} data-auth-pending={pending}
          onClick={() => selectTab("signup")}
          className={`flex-1 py-3 text-center font-medium text-sm transition-colors border-b-2 ${
            activeTab === "signup"
              ? "border-copper text-copper"
              : "border-transparent text-ink-soft hover:text-ink"
          }`}
        >
          حساب جديد
        </button>
      </div>

      <SignInForm
        key={activeTab}
        signingIn={activeTab === "signin"}
        pending={pending}
        error={error}
        onSubmit={submit}
      />

      {/* Divider */}
      <div className="relative my-4">
        <Separator />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-paper px-2 text-xs text-ink-soft">
          أو
        </span>
      </div>

      {/* Google Sign In */}
      <GoogleSignInButton
        onClick={googleSignIn}
        disabled={pending}
      />

      {/* Guest exit */}
      <Link
        href="/platform"
        className="text-center text-sm font-medium text-ink-soft underline mt-4 block"
      >
        كمل اللعب كضيف
      </Link>
    </div>
  )
}
