import { useState, type FormEvent } from "react"
import { requestReset, resetWithCode, resetWithToken } from "@/lib/auth/recovery"
import { useRecoveryRequest } from "./use-recovery-request"

export function useResetPassword(token: string | null) {
  const [email, setEmail] = useState("")
  const [success, setSuccess] = useState(false)
  const { pending, error, setError, run } = useRecoveryRequest()

  function handleRequestReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = String(new FormData(event.currentTarget).get("email") ?? "").trim()
    if (!address) return
    void run(() => requestReset(address), "فشل إرسال كود إعادة التعيين", () => setEmail(address))
  }

  function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const password = String(data.get("newPassword") ?? "")
    const code = data.getAll("digit").join("")
    if (password !== data.get("confirmPassword")) return setError("كلمة المرور غير متطابقة")
    if (password.length < 8) return setError("كلمة المرور لازم تكون 8 حروف على الأقل")
    if (!token && !/^\d{6}$/.test(code)) return setError("أدخل الكود المكون من 6 أرقام")
    void run(
      () => token ? resetWithToken(token, password) : resetWithCode(email, code, password),
      "فشل إعادة تعيين كلمة المرور",
      () => setSuccess(true),
    )
  }

  return { email, pending, error, success, handleRequestReset, handleReset }
}
