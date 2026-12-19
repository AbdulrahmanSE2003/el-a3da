import assert from "node:assert/strict"
import { authError } from "../features/auth/lib/auth-errors"
import { submitOnce } from "../features/auth/lib/submission"

const busy = { current: false }
let calls = 0
const submit = async () => { calls++ }
await Promise.all([submitOnce(busy, submit), submitOnce(busy, submit)])
assert.equal(calls, 1)
await assert.rejects(submitOnce(busy, async () => { throw new Error() }))
await submitOnce(busy, submit)
assert.equal(calls, 2)
for (const failure of [{ status: 503 }, { code: "AUTH_UNAVAILABLE" }, new TypeError()]) {
  assert.match(authError(failure, "fallback"), /الخدمة/)
}

assert.equal(authError({ message: "private" }, "fallback"), "fallback")
assert.equal(authError(null, "fallback"), "fallback")
assert.match(authError({ status: 429 }, "fallback"), /محاولات/)
assert.match(authError({ code: "INVALID_OTP" }, "fallback"), /الكود/)

const originalFetch = globalThis.fetch
const requests: string[] = []
const bodies: unknown[] = []
const replies: Response[] = []
globalThis.fetch = async (input, init) => {
  const body = init?.body ?? (input instanceof Request ? await input.text() : null)
  bodies.push(body ? JSON.parse(String(body)) : null)
  requests.push(input instanceof Request ? input.url : String(input))
  return replies.shift() ?? Response.json({ success: true })
}
try {
  const recovery = await import("../lib/auth/recovery")
  const email = "player@example.invalid"
  await recovery.sendVerificationCode(email)
  await recovery.verifyCode(email, "123456")
  await recovery.requestReset(email)
  await recovery.resetWithCode(email, "123456", "test-password")
  await recovery.verifyToken("test-token")
  await recovery.resetWithToken("test-token", "test-password")
  assert.deepEqual(bodies, [
    { email, type: "email-verification" },
    { email, otp: "123456" },
    { email, type: "forget-password" },
    { email, otp: "123456", password: "test-password" },
    null,
    { token: "test-token", newPassword: "test-password" },
  ])
  assert.equal(new URL(requests[4], "https://local.invalid").searchParams.get("token"), "test-token")
  assert.deepEqual(requests.map(url => url.split("?")[0].split("/api/auth/").pop()), [
    "email-otp/send-verification-otp",
    "email-otp/verify-email",
    "email-otp/send-verification-otp",
    "email-otp/reset-password",
    "verify-email",
    "reset-password",
  ])
  console.log("Auth errors and recovery requests passed")
  const { registerWithEmail, signInWithEmail, startVerification } = await import("../lib/auth/operations")
  const password = " Example-password! "
  const user = { id: "player", email }
  const unverified = () => Response.json({ code: "EMAIL_NOT_VERIFIED" }, { status: 403 })
  const signupStart = requests.length
  for (const response of [
    Response.json({ user, token: null }),
    Response.json({ user: { ...user, id: "synthetic" }, token: null }),
    Response.json({ code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" }, { status: 422 }),
  ]) {
    replies.push(response)
    assert.equal(await registerWithEmail(email, password), "check-email")
    assert.deepEqual(bodies.at(-1), { email, password, name: "player" })
  }
  assert.equal(requests.length - signupStart, 3)
  assert.ok(requests.slice(signupStart).every(url => url.endsWith("/sign-up/email")))
  replies.push(unverified())
  assert.equal(await signInWithEmail(email, password), "verify")
  assert.deepEqual(bodies.slice(-2), [{ email, password }, { email, type: "email-verification" }])
  replies.push(unverified(), Response.json({}, { status: 429 }))
  assert.equal(await signInWithEmail(email, password), "limited")
  replies.push(Response.json({}, { status: 400 }))
  assert.equal(await startVerification(email), "send-failed")
  const before = requests.length
  replies.push(Response.json({ user, token: "mock" }), Response.json({ user, token: "mock" }))
  assert.equal(await registerWithEmail(email, password), "authenticated")
  assert.equal(await signInWithEmail(email, password), "authenticated")
  replies.push(Response.json({ code: "INVALID_EMAIL_OR_PASSWORD" }, { status: 401 }))
  await assert.rejects(signInWithEmail(email, password), { code: "invalid_credentials" })
  replies.push(Response.json({ code: "USER_ALREADY_EXISTS" }, { status: 422 }))
  assert.equal(await registerWithEmail(email, password), "check-email")
  assert.equal(requests.length - before, 4)
  replies.push(Response.json({ status: false }))
  assert.ok((await recovery.verifyCode(email, "123456")).error)
  replies.push(Response.json({ status: true, user: { ...user, emailVerified: true } }))
  assert.equal((await recovery.verifyCode(email, "123456")).error, null)
  console.log("Email registration, initial codes and returning sign-in checks passed")
} finally {
  globalThis.fetch = originalFetch
}
