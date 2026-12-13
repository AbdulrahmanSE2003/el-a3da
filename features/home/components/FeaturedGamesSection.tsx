"use client"

import { ChevronLeft } from "lucide-react"
import Link from "next/link"

import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface FeaturedGameItem {
  id: string
  title: string
  meta: string
  href: string
  src: string
  badge?: string
}

const FEATURED_GAMES: FeaturedGameItem[] = [
  {
    id: "amir-el-zalam",
    title: "أمير الظلام",
    meta: "جاهز تكسب المافيا؟",
    href: "/platform/games/amir-el-zalam",
    src: "/images/cards/games/amir.jpg",
    badge: "الأشهر",
  },
  {
    id: "casino",
    title: "كازينو الألعاب",
    meta: "جمع أصحابك في الكازينو!",
    href: "/platform/games/casino",
    src: "/images/cards/games/casino.jpg",
  },
]

interface FeaturedGamesSectionProps {
  items?: FeaturedGameItem[]
  allGamesHref?: string
  className?: string
}

export function FeaturedGamesSection({
  items = FEATURED_GAMES,
  allGamesHref = "/platform/games",
  className,
}: FeaturedGamesSectionProps) {
  const sound = useOptionalSound()

  return (
    <section className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-black text-ink">ألعاب مميزة</h2>

        <Link
          href={allGamesHref}
          onClick={() => sound?.play("uiClick")}
          className="inline-flex items-center gap-0.5 text-xs font-bold text-copper transition-colors"
        >
          <span>كل الألعاب</span>
          <ChevronLeft className="size-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => sound?.play("uiClick")}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-2.5 text-start transition-colors hover:border-copper/50 hover:bg-paper-warm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-paper-warm">
              <Image
                width={88}
                height={144}
                src={item.src}
                alt={item.title}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {item.badge && (
                <span className="absolute inset-e-2.5 top-2.5 rounded-full bg-accent-theme px-3 py-1 text-[11px] font-extrabold text-primary-foreground shadow-xs">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="mt-3 space-y-0.5 px-1 pb-1">
              <h3 className="line-clamp-1 text-base font-black text-card-foreground">
                {item.title}
              </h3>
              <p className="line-clamp-1 text-[11px] font-semibold text-muted-foreground">
                {item.meta}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
