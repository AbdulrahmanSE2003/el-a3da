import { useEffect, useState, type FormEvent } from "react"
import { verifyCode, verifyToken } from "@/lib/auth/recovery"
import { startVerification } from "@/lib/auth/operations"
import { useRecoveryRequest } from "./use-recovery-request"

export function useEmailVerification(token: string | null, email: string, delivery: string | null) {
  const [success, setSuccess] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(delivery === "limited" ? 60 : 0)
  const [sendFailed, setSendFailed] = useState(delivery === "send-failed")
  const { pending, error, run } = useRecoveryRequest(Boolean(token))

  useEffect(() => {
    if (!token) return
    const timer = setTimeout(() => {
      void run(() => verifyToken(token), "فشل التحقق من البريد", () => setSuccess(true))
    }, 0)
    return () => clearTimeout(timer)
  }, [run, token])

  useEffect(() => {
    if (!resendCooldown) return
    const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
    return () => clearTimeout(timer)
  }, [resendCooldown])

  function handleCodeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const code = new FormData(event.currentTarget).getAll("digit").join("")
    if (!email || !/^\d{6}$/.test(code) || pending) return
    void run(() => verifyCode(email, code), "كود غير صحيح", () => setSuccess(true))
  }

  function handleResend() {
    if (!email || pending || resendCooldown) return
    void run(async () => {
      const result = await startVerification(email)
      if (result === "limited") {
        setResendCooldown(60)
        return { error: { status: 429 } }
      }
      return { error: result === "verify" ? null : result }
    }, "فشل إعادة الإرسال", () => {
      setSendFailed(false)
      setResendCooldown(60)
    })
  }

  return { success, pending, error, sendFailed, handleCodeSubmit, handleResend, resendCooldown }
}
