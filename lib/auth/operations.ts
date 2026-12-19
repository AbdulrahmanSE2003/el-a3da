"use client"

import { authClient } from "./client"
import { sendVerificationCode } from "./recovery"

// Request the first code on submission, never on page load or refresh.
export async function startVerification(email: string) {
  try {
    const { data, error } = await sendVerificationCode(email)
    if (error) throw error
    if (!data?.success) return "send-failed"
    return "verify"
  } catch (error) {
    if (error && typeof error === "object" && "status" in error && error.status === 429) return "limited"
    return "send-failed"
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    const { data, error } = await authClient.signIn.email({ email, password })
    if (error) throw error
    if (!data?.user) throw new Error("Missing sign-in result")
    return "authenticated"
  } catch (error) {
    if (error && typeof error === "object" && "code" in error &&
        (error.code === "EMAIL_NOT_VERIFIED" || error.code === "email_not_confirmed")) {
      return startVerification(email)
    }
    throw error
  }
}

function hasDuplicateCode(error: unknown) {
  if (!error || typeof error !== "object") return false
  const code = "code" in error ? error.code : null
  return code === "USER_ALREADY_EXISTS" || code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" ||
    code === "user_already_exists" || code === "email_exists"
}

export async function registerWithEmail(email: string, password: string) {
  try {
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name: email.split("@")[0],
    })
    if (error) throw error
    // A tokenless response can represent either a new or an existing account.
    return data?.token ? "authenticated" : "check-email"
  } catch (error) {
    if (hasDuplicateCode(error) ||
        (error && typeof error === "object" && "error" in error && hasDuplicateCode(error.error))) {
      return "check-email"
    }
    throw error
  }
}

export async function signInWithGoogle(callbackURL: string) {
  const { error } = await authClient.signIn.social({ provider: "google", callbackURL })
  if (error) throw error
}
