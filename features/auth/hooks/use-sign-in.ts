import { useRef, useState, type FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { registerWithEmail, signInWithEmail, signInWithGoogle, startVerification } from "@/lib/auth/operations"
import { authError } from "../lib/auth-errors"
import { safePlayerRedirect } from "../lib/redirects"
import { submitOnce } from "../lib/submission"

type Tab = "signin" | "signup"

export function useSignIn() {
  const router = useRouter()
  const redirectTo = safePlayerRedirect(useSearchParams().get("redirectTo"))
  const [activeTab, setActiveTab] = useState<Tab>("signin")
  const [registrationEmail, setRegistrationEmail] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const busy = useRef(false)

  function selectTab(tab: Tab) {
    if (busy.current) return
    setActiveTab(tab)
    setRegistrationEmail("")
    setError(null)
  }

  async function run(operation: () => Promise<void>, fallback: string) {
    return submitOnce(busy, async () => {
      setPending(true)
      setError(null)
      try {
        await operation()
      } catch (cause) {
        setError(authError(cause, fallback))
      } finally {
        setPending(false)
      }
    })
  }

  function openVerification(email: string, delivery?: string) {
    const params = new URLSearchParams({ email, redirectTo })
    if (delivery) params.set("delivery", delivery)
    router.push(`/platform/account/verify-email?${params}`)
  }

  function requestCode() {
    return run(async () => {
      openVerification(registrationEmail, await startVerification(registrationEmail))
    }, "تعذّر إرسال الكود")
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email") ?? "").trim().toLowerCase()
    const password = String(data.get("password") ?? "")
    const signingIn = activeTab === "signin"
    const authenticate = signingIn ? signInWithEmail : registerWithEmail
    return run(async () => {
      const result = await authenticate(email, password)
      if (result === "check-email") {
        setRegistrationEmail(email)
        return
      }
      if (result !== "authenticated") {
        openVerification(email, result)
        return
      }
      router.replace(redirectTo)
      router.refresh()
    }, signingIn ? "تعذّر تسجيل الدخول. جرّب تاني بعد شوية." : "تعذّر إنشاء الحساب. لو عندك حساب، سجّل الدخول أو استعد كلمة المرور.")
  }

  function googleSignIn() {
    return run(() => signInWithGoogle(redirectTo), "فشل تسجيل الدخول بحساب Google")
  }

  return { activeTab, selectTab, pending, error, submit, googleSignIn,
    registrationEmail, requestCode, enterCode: () => openVerification(registrationEmail) }
}
