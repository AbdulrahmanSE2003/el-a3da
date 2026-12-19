"use client"

import { authClient } from "./client"

export function sendVerificationCode(email: string) {
  return authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" })
}

export async function verifyCode(email: string, otp: string) {
  const { data, error } = await authClient.emailOtp.verifyEmail({ email, otp })
  if (error) return { error }
  return { error: data?.status && data.user?.emailVerified ? null : { code: "INVALID_OTP" } }
}

export function verifyToken(token: string) {
  return authClient.verifyEmail({ query: { token } })
}

export function requestReset(email: string) {
  return authClient.emailOtp.sendVerificationOtp({ email, type: "forget-password" })
}

export function resetWithCode(email: string, otp: string, password: string) {
  return authClient.emailOtp.resetPassword({ email, otp, password })
}

export function resetWithToken(token: string, newPassword: string) {
  return authClient.resetPassword({ token, newPassword })
}
