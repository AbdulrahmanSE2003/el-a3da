import type { FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Label } from "@/components/ui/label"

interface SignInFormProps {
  signingIn: boolean
  pending: boolean
  error: string | null
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function SignInForm({ signingIn, pending, error, onSubmit }: SignInFormProps) {
  const action = signingIn ? "تسجيل الدخول" : "إنشاء الحساب"
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      {error && (
        <p
          role="alert"
          aria-live="polite"
          className="border-2 border-danger-brand/40 bg-danger-brand/5 px-3 py-2 text-xs leading-relaxed font-bold text-danger-brand"
        >
          {error}
        </p>
      )}

      <div>
        <Label htmlFor="signin-email">البريد الإلكتروني</Label>
        <Input
          id="signin-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          dir="ltr"
          required
          autoFocus
          disabled={pending}
          aria-invalid={error ? true : undefined}
          className="text-start"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <div className="flex justify-between">
          <Label htmlFor="signin-password">كلمة المرور</Label>
          {signingIn && (
            <Link
              href="/platform/account/reset-password"
              className="text-sm font-medium text-copper underline"
            >
              نسيت كلمة المرور؟
            </Link>
          )}
        </div>
        <PasswordInput
          id="signin-password"
          name="password"
          autoComplete={signingIn ? "current-password" : "new-password"}
          dir="ltr"
          required
          disabled={pending}
          aria-invalid={error ? true : undefined}
          className="text-start"
          placeholder="••••••••••••"
        />
      </div>

      <Button type="submit" disabled={pending} data-auth-pending={pending} className="w-full">
        {pending ? `جاري ${action}...` : action}
      </Button>
    </form>
  )
}
