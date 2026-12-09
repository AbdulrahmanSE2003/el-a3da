"use client"

import Image from "next/image"
import Link from "next/link"
import LogoDark from "@/public/images/app-icon.jpeg"
import LogoLight from "@/public/images/app-icon-light.jpeg"
import { usePathname } from "next/navigation"
import { cn } from "cn"
import { Button } from "../ui/button"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import Loading from "@/app/loading"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"

const links = [
  { href: "/", label: "الصفحة الرئيسية" },
  { href: "/about", label: "عن القعدة" },
  { href: "/platform", label: "جرب القعدة" },
  { href: "/changelog", label: "التحديثات" },
  { href: "/download", label: "التحميل" },
]

const Navbar = () => {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    if (latest < 80) {
      setHidden(false)
      return
    }

    setHidden(latest > previous)
  })

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])
  if (!mounted) return <Loading />
  const imageSrc = theme === "dark" ? LogoLight : LogoDark
  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-between border-b border-border/50 bg-background/90 p-4 py-2 backdrop-blur-xl"
    >
      {" "}
      <Link
        href="/"
        className="flex items-center gap-2 text-2xl font-bold tracking-tight"
      >
        <div className="h-10 w-10 shrink-0 overflow-hidden">
          <Image
            src={imageSrc}
            alt="App Icon"
            width={40}
            height={40}
            className="block h-full w-full rounded-md object-cover"
          />
        </div>
        <span>القعدة</span>
      </Link>
      <nav className="hidden items-center gap-8 text-sm md:flex">
        {links.map((link, i) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={i}
              href={link.href}
              className={cn(
                "transition-opacity hover:opacity-60",
                isActive ? "font-bold opacity-100" : "font-semibold opacity-85"
              )}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={theme === "dark" ? "الوضع الفاتح" : "الوضع الليلي"}
        >
          {theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          )}
        </Button>
        <Button asChild variant={"marketing"} size={"sm"} className="px-6">
          <Link href="/download">حمل القعدة</Link>
        </Button>
      </div>
    </motion.header>
  )
}

export default Navbar
