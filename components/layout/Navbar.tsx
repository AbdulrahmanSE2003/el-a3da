"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"

import { useMounted } from "@/hooks/use-mounted"
import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import LogoDark from "@/public/images/app-icon.jpeg"

const LINKS = [
  { href: "/", label: "الصفحة الرئيسية" },
  { href: "/about", label: "عن القعدة" },
  { href: "/platform", label: "اللعبة" },
  { href: "/changelog", label: "التحديثات" },
  { href: "/download", label: "التحميل" },
]

const Navbar = () => {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const sound = useOptionalSound()

  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    if (menuOpen || latest < 80) {
      setHidden(false)
      return
    }

    if (latest - previous > 4) {
      setHidden(true)
    } else if (previous - latest > 4) {
      setHidden(false)
    }
  })

  const toggleTheme = () => {
    sound?.play("uiClick")
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.22, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 px-4 py-3 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => {
            sound?.play("uiClick")
            setMenuOpen(false)
          }}
          className="group flex items-center gap-2.5 rounded-xl py-0.5 text-xl font-black tracking-tight text-ink focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none"
        >
          <span className="size-9 shrink-0 overflow-hidden rounded-xl border border-ink/15 bg-paper-warm shadow-xs transition-transform duration-200 group-hover:scale-105">
            <Image
              src={LogoDark}
              alt="شعار القعدة"
              width={36}
              height={36}
              className="block size-full object-cover"
            />
          </span>
          <span>القعدة</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 rounded-full border border-ink/10 bg-paper-warm/70 p-1 text-sm md:flex"
        >
          {LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => sound?.play("uiClick")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 whitespace-nowrap transition-all duration-150 focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none",
                  isActive
                    ? "bg-ink font-bold text-paper shadow-xs"
                    : "font-medium text-ink-soft hover:bg-paper hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الليلي"}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-paper-warm text-ink shadow-2xs transition-all duration-150 hover:border-ink/25 hover:bg-paper focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none active:scale-95"
          >
            {mounted ? (
              isDark ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )
            ) : (
              <span className="size-4" />
            )}
          </button>

          <Link
            href={MARKETING_LINKS.play}
            onClick={() => sound?.play("uiClick")}
            className="inline-flex h-9 items-center justify-center rounded-full bg-accent-theme px-5 text-sm font-extrabold text-primary-foreground shadow-xs transition-all duration-150 hover:bg-copper focus-visible:ring-2 focus-visible:ring-accent-theme focus-visible:ring-offset-2 focus-visible:ring-offset-paper focus-visible:outline-none active:scale-[0.98]"
          >
            {CTA_LABELS.play}
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => {
            sound?.play("uiClick")
            setMenuOpen((prev) => !prev)
          }}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-paper-warm text-ink shadow-2xs transition-all duration-150 hover:bg-paper focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none active:scale-95 md:hidden"
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-50 px-4 pt-2 md:hidden"
          >
            <div className="flex flex-col gap-1 rounded-2xl border border-ink/10 bg-paper-warm/95 p-3 shadow-xl backdrop-blur-md">
              {LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`)

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      sound?.play("uiClick")
                      setMenuOpen(false)
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none",
                      isActive
                        ? "bg-ink font-bold text-paper shadow-2xs"
                        : "font-medium text-ink-soft hover:bg-paper hover:text-ink"
                    )}
                  >
                    <span>{link.label}</span>
                  </Link>
                )
              })}

              <div className="mt-2 flex flex-col gap-2 border-t border-ink/10 pt-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-between rounded-xl border border-ink/10 bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:bg-paper/70 focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:outline-none"
                >
                  <span>{isDark ? "الوضع الفاتح" : "الوضع الليلي"}</span>
                  {mounted ? (
                    isDark ? (
                      <Sun className="size-4 text-ink-soft" />
                    ) : (
                      <Moon className="size-4 text-ink-soft" />
                    )
                  ) : (
                    <span className="size-4" />
                  )}
                </button>

                <Link
                  href={MARKETING_LINKS.play}
                  onClick={() => {
                    sound?.play("uiClick")
                    setMenuOpen(false)
                  }}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-accent-theme px-4 text-sm font-extrabold text-primary-foreground shadow-xs transition-colors hover:bg-copper focus-visible:ring-2 focus-visible:ring-accent-theme focus-visible:ring-offset-2 focus-visible:ring-offset-paper-warm focus-visible:outline-none active:scale-[0.99]"
                >
                  {CTA_LABELS.play}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
