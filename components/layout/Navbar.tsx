"use client"

import { useState } from "react"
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

import { Button } from "@/components/ui/button"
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

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    if (menuOpen || latest < 80) {
      setHidden(false)
      return
    }

    setHidden(latest > previous)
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
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/95 px-4 py-2.5 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => {
            sound?.play("uiClick")
            setMenuOpen(false)
          }}
          className="flex items-center gap-2.5 text-xl font-black tracking-tight text-ink"
        >
          <div className="size-9 shrink-0 overflow-hidden rounded-lg border-2 border-ink shadow-[2px_2px_0_var(--color-ink)]">
            <Image
              src={LogoDark}
              alt="شعار القعدة"
              width={36}
              height={36}
              className="block size-full object-cover"
            />
          </div>
          <span>القعدة</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-5 text-sm md:flex"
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
                onClick={() => sound?.play("uiClick")}
                className={cn(
                  "rounded-md px-2 py-1 whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-ink font-black text-paper"
                    : "font-bold text-ink/80 hover:bg-paper-warm hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="تغيير المظهر"
            className="border-2 border-ink bg-paper-warm shadow-[2px_2px_0_var(--color-ink)]"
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
          </Button>

          <Button
            asChild
            variant="marketing"
            size="sm"
            onClick={() => sound?.play("uiClick")}
            className="px-5 font-extrabold"
          >
            <Link href={MARKETING_LINKS.play}>{CTA_LABELS.play}</Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => {
            sound?.play("uiClick")
            setMenuOpen((prev) => !prev)
          }}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="border-2 border-ink bg-paper-warm shadow-[2px_2px_0_var(--color-ink)] md:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-50 px-4 pt-2 md:hidden"
          >
            <div className="shadow-brutal flex flex-col gap-1 rounded-2xl border-2 border-ink bg-paper-warm p-3">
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
                    onClick={() => {
                      sound?.play("uiClick")
                      setMenuOpen(false)
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors",
                      isActive
                        ? "border-2 border-ink bg-ink font-black text-paper"
                        : "font-bold text-ink hover:bg-paper"
                    )}
                  >
                    <span>{link.label}</span>
                  </Link>
                )
              })}

              <div className="mt-2 flex flex-col gap-2 border-t-2 border-ink/10 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    toggleTheme()
                    setMenuOpen(false)
                  }}
                  className="h-10 w-full justify-between border-2 border-ink bg-paper px-3.5 font-bold"
                >
                  <span>{isDark ? "الوضع الفاتح" : "الوضع الليلي"}</span>
                  {mounted ? (
                    isDark ? (
                      <Sun className="size-4" />
                    ) : (
                      <Moon className="size-4" />
                    )
                  ) : (
                    <span className="size-4" />
                  )}
                </Button>

                <Button
                  asChild
                  variant="marketing"
                  size="lg"
                  onClick={() => {
                    sound?.play("uiClick")
                    setMenuOpen(false)
                  }}
                  className="w-full font-extrabold"
                >
                  <Link href={MARKETING_LINKS.play}>{CTA_LABELS.play}</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
