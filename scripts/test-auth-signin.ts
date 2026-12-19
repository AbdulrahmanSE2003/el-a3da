import assert from "node:assert/strict"
import { accountLink, safePlayerRedirect } from "../features/auth/lib/redirects"

assert.deepEqual(accountLink("/platform", "guest"), {
  href: "/platform/account/sign-in", label: "تسجيل الدخول",
})
assert.deepEqual(accountLink("/platform", "authenticated"), {
  href: "/platform/account", label: "حسابي",
})
for (const path of ["/platform/account", "/platform/account/sign-in", "/platform/account/reset-password", "/platform/account/verify-email"]) {
  assert.equal(accountLink(path, "guest"), null)
  assert.equal(accountLink(path, "authenticated"), null)
}
const link = accountLink("/platform/topics", "guest")
assert.ok(link)
assert.equal(new URL(link.href, "https://local.invalid").searchParams.get("redirectTo"), "/platform/topics")

for (const value of [
  null, "", "/admin", "/platform-other", "/platform/../admin", "/platform/%2e%2e/admin",
  "https://example.org/platform", "//example.org/platform", "/\\example.org/platform",
  "javascript:void(0)", "/\n/example.org/platform",
]) {
  assert.equal(safePlayerRedirect(value), "/platform")
}

for (const path of ["/platform", "/platform/account", "/platform/settings?tab=theme#contrast"]) {
  assert.equal(safePlayerRedirect(path), path)
}

console.log("Player sign-in redirect checks passed")
