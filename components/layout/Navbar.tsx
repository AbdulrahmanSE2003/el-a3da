"use client"

import Image from "next/image"
import Link from "next/link"
import LogoDark from "@/public/images/app-icon.jpeg"
import { usePathname } from "next/navigation"
import { cn } from "cn"
import { Button } from "../ui/button"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu, X } from "lucide-react"
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion"
import { useState } from "react"
import { useMounted } from "@/hooks/use-mounted"
import { CTA_LABELS, MARKETING_LINKS } from "@/lib/marketing/config"

const links = [
  { href: "/", label: "الصفحة الرئيسية" },
  { href: "/about", label: "عن القعدة" },
  { href: "/platform ", label: "اللعبة" },
  { href: "/changelog", label: "التحديثات" },
  { href: "/download", label: "التحميل" },
]

const Navbar = () => {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()

  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    if (latest < 80) {
      setHidden(false)
      return
    }

    setHidden(latest > previous)
  })

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-between border-b border-border/50 bg-background/90 p-4 py-2 backdrop-blur-xl"
    >
      <Link
        href="/"
        className="flex items-center gap-2 text-2xl font-bold tracking-tight"
      >
        <div className="h-10 w-10 shrink-0 overflow-hidden">
          <Image
            src={LogoDark}
            alt="App Icon"
            width={40}
            height={40}
            className="block h-full w-full rounded-md object-cover"
          />
        </div>
        <span>القعدة</span>
      </Link>
      <div className="flex items-center gap-2">
        {/* Mobile menu button — opens tabs + actions on small screens */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="القائمة"
          className="md:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>

        {/* Desktop: tabs + actions stay inline */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {links.map((link, i) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={i}
                href={link.href}
                className={cn(
                  "whitespace-nowrap transition-opacity hover:opacity-60",
                  isActive
                    ? "font-bold text-accent-theme opacity-100"
                    : "font-semibold opacity-85"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="تغيير المظهر"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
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
            variant={"marketing"}
            size={"sm"}
            className="px-6 max-sm:px-4 max-sm:text-sm"
          >
            <Link href={MARKETING_LINKS.play}>{CTA_LABELS.play}</Link>
          </Button>
        </div>

        {/* Mobile: tabs + actions revealed inside the slide-over menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute top-full right-0 left-0 mt-2 md:hidden"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="flex flex-col gap-1 rounded-2xl border border-border bg-background p-4 shadow-lg backdrop-blur-xl"
              >
                {links.map((link, i) => {
                  const isActive = pathname === link.href
                  return (
                    <Link
                      key={i}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-4 py-2.5 transition-colors hover:bg-accent-theme/10",
                        isActive
                          ? "bg-accent-theme/10 font-bold text-accent-theme"
                          : "font-semibold opacity-90 hover:opacity-100"
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
                <div className="mt-4 flex flex-col gap-2 border-t border-border/50 pt-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                      setMenuOpen(false)
                    }}
                    aria-label="تغيير المظهر"
                    className="w-full justify-between"
                  >
                    <span>
                      {resolvedTheme === "dark"
                        ? "الوضع الفاتح"
                        : "الوضع الليلي"}
                    </span>
                    {mounted ? (
                      resolvedTheme === "dark" ? (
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
                    onClick={() => setMenuOpen(false)}
                    className="w-full"
                  >
                    <Link href={MARKETING_LINKS.play}>{CTA_LABELS.play}</Link>
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Navbar
