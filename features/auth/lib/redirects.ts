import type { PlayerAuthState } from "@/lib/auth/types"

export function playerSignInHref(pathname: string) {
  const target = safePlayerRedirect(pathname)
  const base = "/platform/account/sign-in"
  return target === "/platform" ? base : base + "?redirectTo=" + encodeURIComponent(target)
}

export function accountLink(pathname: string, status: PlayerAuthState["status"]) {
  if (/^\/platform\/account(?:\/|$)/.test(pathname)) return null
  return status === "guest"
    ? { href: playerSignInHref(pathname), label: "تسجيل الدخول" }
    : { href: "/platform/account", label: "حسابي" }
}

export function safePlayerRedirect(value: string | null): string {
  const fallback = "/platform"
  if (!value?.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback
  try {
    const base = "https://player.invalid"
    const url = new URL(value, base)
    if (url.origin !== base || !/^\/platform(?:\/|$)/.test(url.pathname)) return fallback
    return url.pathname + url.search + url.hash
  } catch {
    return fallback
  }
}
