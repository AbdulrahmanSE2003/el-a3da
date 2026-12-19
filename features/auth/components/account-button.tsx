"use client"

import { LoaderCircle, LogOut, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { usePlayerSession } from "@/lib/auth/client"
import { useSignOut } from "../hooks/use-sign-out"
import { accountLink } from "../lib/redirects"

export function AccountButton() {
  const pathname = usePathname()
  const { status } = usePlayerSession()
  const link = accountLink(pathname, status)
  if (!link) return null

  return (
    <>
      <Button
        asChild
        variant="outline"
        size="sm"
        className="gap-1.5 rounded-xl px-2.5 text-xs shadow-[2px_2px_0_var(--color-ink)] hover:shadow-none"
      >
        <Link href={link.href}>
          <User aria-hidden="true" />
          {link.label}
        </Link>
      </Button>
      {status === "authenticated" && pathname !== "/platform/settings" && (
        <LogoutButton />
      )}
    </>
  )
}

function LogoutButton() {
  const { signOut, pending, error } = useSignOut()
  const label = pending ? "جاري تسجيل الخروج..." : "تسجيل الخروج"

  return (
    <div className="relative">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-10 rounded-xl text-danger-brand shadow-[2px_2px_0_var(--color-ink)] hover:shadow-none"
        aria-label={label}
        title={label}
        disabled={pending}
        data-auth-pending={pending}
        onClick={signOut}
      >
        {pending ? (
          <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
        ) : (
          <LogOut aria-hidden="true" />
        )}
      </Button>
      {error && (
        <p role="alert" className="absolute top-full left-1/2 z-20 mt-2 w-36 -translate-x-1/2 rounded-lg border border-danger-brand bg-paper p-2 text-xs text-danger-brand">
          {error}
        </p>
      )}
    </div>
  )
}
