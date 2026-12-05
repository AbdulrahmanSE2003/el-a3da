"use client"

import Image from "next/image"
import Link from "next/link"
import Logo from "@/public/images/app-icon.jpeg"
import { usePathname } from "next/navigation"
import { cn } from "cn"
import { Button } from "../ui/button"

const links = [
  { href: "/", label: "الصفحة الرئيسية" },
  { href: "/about", label: "عن القعدة" },
  { href: "/platform", label: "جرب القعدة" },
  { href: "/changelog", label: "التحديثات" },
  { href: "/download", label: "التحميل" },
]

const Navbar = () => {
  const pathname = usePathname()
  return (
    <header className="relative z-50 mx-auto flex max-w-7xl items-center justify-between p-4">
      <Link
        href="/"
        className="flex items-center gap-2 text-2xl font-bold tracking-tight"
      >
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={Logo}
            alt="App Icon"
            width={40}
            height={40}
            className="block h-full w-full rounded-[0.5rem] object-cover"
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
        <Button asChild variant={"marketing"} size={"sm"} className="px-6">
          <Link href="/platform">ابدأ قعدة</Link>
        </Button>
      </div>
    </header>
  )
}

export default Navbar
