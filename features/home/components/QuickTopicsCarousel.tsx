"use client"

import Link from "next/link"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { useOptionalSound } from "@/lib/sounds"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface QuickTopicItem {
  id: string
  title: string
  href: string
  src: string
}

const QUICK_TOPICS: QuickTopicItem[] = [
  {
    id: "topics",
    title: "مواضيع",
    href: "/platform/topics",
    src: "/images/cards/games/topics.jpg",
  },
  {
    id: "sheikh",
    title: "شيخ الحارة",
    href: "/platform/sheikh",
    src: "/images/cards/games/sheikh.jpg",
  },
  {
    id: "challenges",
    title: "تحديات",
    href: "/platform/challenges",
    src: "/images/cards/games/challenges.jpg",
  },
  {
    id: "zad-el-qa3da",
    title: "زاد القعدة",
    href: "/platform/topics",
    src: "/images/cards/games/topics.jpg",
  },
]

interface QuickTopicsCarouselProps {
  items?: QuickTopicItem[]
  className?: string
}

export function QuickTopicsCarousel({
  items = QUICK_TOPICS,
  className,
}: QuickTopicsCarouselProps) {
  const sound = useOptionalSound()

  return (
    <section className={cn("space-y-2.5", className)}>
      <h2 className="text-start text-sm font-black text-ink">محتوى القعدة</h2>

      <Carousel
        opts={{
          align: "start",
          dragFree: true,
          direction: "rtl",
        }}
        className="w-full"
      >
        <CarouselContent className="-ms-2.5">
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-[35%] ps-2.5 sm:basis-1/4"
            >
              <Link
                href={item.href}
                onClick={() => sound?.play("uiClick")}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-copper/50 hover:bg-paper-warm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <div className="flex size-18 items-center justify-center overflow-hidden rounded-xl bg-danger-brand shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <Image
                    width={64}
                    height={64}
                    src={item.src}
                    alt={item.title}
                    className="size-full object-cover"
                  />
                </div>

                <span className="line-clamp-1 text-center text-xs font-extrabold text-card-foreground">
                  {item.title}
                </span>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
