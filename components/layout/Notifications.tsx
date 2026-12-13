"use client"

import { Bell, Smartphone } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { useSound } from "@/lib/sounds"

interface NotificationsProps {
  onClick?: () => void
  unreadCount?: number
  appDownloadHref?: string
}

const Notifications = ({
  onClick,
  unreadCount = 0,
  appDownloadHref = "/download",
}: NotificationsProps) => {
  const { play } = useSound()

  const handleClick = () => {
    play("uiClick")
  }

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label="الإشعارات"
          className="relative flex size-9 items-center justify-center rounded-full border border-ink/15 bg-paper transition-colors hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-copper focus-visible:outline-none"
        >
          <Bell className="size-4 text-ink" />
          {unreadCount > 0 && (
            <span
              dir="ltr"
              className="pointer-events-none absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full bg-amber-500 text-[10px] leading-none font-bold text-ink tabular-nums"
            >
              {unreadCount}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-80 rounded-2xl border-ink/15 bg-paper p-0"
      >
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <div>
            <p className="text-sm font-bold text-ink">الإشعارات</p>
            <p className="mt-0.5 text-xs text-ink-soft">آخر أخبار قعدة</p>
          </div>

          <span className="rounded-full bg-copper/15 px-2.5 py-0.5 text-[10px] font-bold text-copper">
            {unreadCount} جديد
          </span>
        </div>

        <DropdownMenuSeparator className="m-0 bg-ink/10" />

        <div className="flex flex-col gap-3 px-3.5 py-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink-soft">
              <Bell className="size-4" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-ink">
                لسا مفيش إشعارات دلوقتي
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                أي جديد هيتبعت هنا أول بأول، بس الأفضل دلوقتي تحمّل الأبليكيشن
                وتجرب القعدة عليه.
              </p>
            </div>
          </div>

          <Link
            href={appDownloadHref}
            onClick={handleClick}
            className="flex items-center justify-center gap-2 rounded-xl border border-ink/15 bg-ink/5 px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-copper/40 hover:bg-copper/10 hover:text-copper"
          >
            <Smartphone className="size-4" />
            <span>حمّل التطبيق</span>
          </Link>
        </div>

        <DropdownMenuSeparator className="m-0 bg-ink/10" />

        <div className="px-3.5 py-2 text-center">
          <span className="text-xs font-semibold text-ink-soft">
            أنت على اطلاع بكل جديد ✨
          </span>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Notifications
