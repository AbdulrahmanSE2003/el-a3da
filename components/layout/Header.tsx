"use client"

import {
  ArrowRight,
  Bell,
  BellDotIcon,
  Gamepad2,
  Gift,
  LogOut,
  Megaphone,
  Moon,
  Settings,
  Sun,
  User2,
  Volume2,
  VolumeX,
} from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useMounted } from "@/hooks/use-mounted"
import { useSound } from "@/lib/sounds"

interface HeaderProps {
  stamp?: string
  href?: string
  linkText?: string
}

const Header = ({ stamp, href, linkText }: HeaderProps) => {
  const { resolvedTheme, setTheme } = useTheme()
  const {
    settings: { enabled },
    setEnabled,
    play,
  } = useSound()
  const mounted = useMounted()

  const handleClick = () => {
    play("uiClick")
  }

  const toggleTheme = (e: Event) => {
    // منع قفل القائمة تلقائياً عشان المستخدم يشوف التغيير بعينه
    e.preventDefault()
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
    play("uiClick")
  }

  const toggleSound = (e: Event) => {
    e.preventDefault()
    setEnabled(!enabled)
    if (!enabled) play("uiClick")
  }

  return (
    <header className="relative z-10 w-full max-w-xl border-b border-ink/10">
      <div className="flex items-center justify-between p-3">
        {/* زر الرجوع / الرئيسية */}
        <Link
          onClick={handleClick}
          href={href || "/platform"}
          className="group flex items-center gap-1.5 text-xs font-bold text-ink-soft transition-colors hover:text-copper"
        >
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          <span>{linkText || "الرئيسية"}</span>
        </Link>

        {/* الجزء الأيسر: التاج (لو موجود) + قائمة المستخدم */}
        <div className="flex items-center gap-3">
          {stamp && (
            <span className="rounded-full bg-ink-soft/10 px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
              {stamp}
            </span>
          )}

          {/* NOTE Leave for now Till we implement notification system */}
          {/* <DropdownMenu dir="rtl">
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                onClick={handleClick}
                aria-label="الإشعارات"
                className="relative flex size-8 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
              >
                <Bell className="size-5 text-ink-soft" />
                <span className="absolute inset-s-1 top-1 size-2 rounded-full bg-copper ring-2 ring-background" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-80 border-ink/10"
            >
              <div className="flex items-center justify-between px-3 py-2">
                <div>
                  <p className="text-sm font-bold">الإشعارات</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    آخر أخبار قعدة
                  </p>
                </div>

                <span className="rounded-full bg-copper/10 px-2 py-1 text-[10px] font-bold text-copper">
                  2 جديد
                </span>
              </div>

              <DropdownMenuSeparator className="bg-ink/10" />

              <div className="flex flex-col">
                {[
                  {
                    id: 1,
                    icon: Gift,
                    title: "مفاجأة جديدة!",
                    description: "استعد لمفاجآت وتحديات جديدة في قعدة.",
                    time: "منذ 5 دقائق",
                    unread: true,
                  },
                  {
                    id: 2,
                    icon: Gamepad2,
                    title: "تحديث الألعاب",
                    description: "فيه حاجات جديدة مستنياك في كافيه الألعاب.",
                    time: "منذ ساعة",
                    unread: true,
                  },
                  {
                    id: 3,
                    icon: Megaphone,
                    title: "أهلاً بيك في قعدة",
                    description: "مكانك الجديد للضحك والتحديات واللمة الحلوة.",
                    time: "أمس",
                    unread: false,
                  },
                ].map((notification) => {
                  const Icon = notification.icon

                  return (
                    <div
                      key={notification.id}
                      className="relative flex gap-3 px-3 py-3 transition-colors hover:bg-ink/3"
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-copper/10 text-copper">
                        <Icon className="size-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold">
                            {notification.title}
                          </p>

                          {notification.unread && (
                            <span className="size-1.5 shrink-0 rounded-full bg-copper" />
                          )}
                        </div>

                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          {notification.description}
                        </p>

                        <p className="mt-1.5 text-[10px] text-ink-soft/60">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <DropdownMenuSeparator className="bg-ink/10" />

              <div className="px-3 py-2 text-center">
                <span className="text-xs font-semibold text-muted-foreground">
                  أنت على اطلاع بكل جديد ✨
                </span>
              </div>
            </DropdownMenuContent>
          </DropdownMenu> */}

          <DropdownMenu dir="rtl">
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                onClick={handleClick}
                aria-label="قائمة الحساب والإعدادات"
                className="flex size-8 items-center justify-center rounded-full border border-ink/10 bg-ink-soft/10 text-ink-soft transition-all duration-200 hover:border-copper/40 hover:text-copper focus:ring-2 focus:ring-copper/20 focus:outline-none"
              >
                <User2 className="size-4" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-56 border-ink/10"
            >
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm leading-none font-semibold">حسابي</p>
                  <p className="text-xs text-muted-foreground">
                    تخصيص التجربة والإعدادات
                  </p>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator className="bg-ink/10" />

              {/* التفضيلات السريعة */}
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onSelect={toggleTheme}
                  className="flex cursor-pointer items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    {mounted && resolvedTheme === "dark" ? (
                      <Sun className="size-4 text-copper" />
                    ) : (
                      <Moon className="size-4 text-ink-soft" />
                    )}
                    <span>المظهر</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {mounted
                      ? resolvedTheme === "dark"
                        ? "داكن"
                        : "فاتح"
                      : "..."}
                  </span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={toggleSound}
                  className="flex cursor-pointer items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    {mounted && enabled ? (
                      <Volume2 className="size-4 text-copper" />
                    ) : (
                      <VolumeX className="size-4 text-ink-soft" />
                    )}
                    <span>المؤثرات الصوتية</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {mounted ? (enabled ? "مفعّل" : "مكتوم") : "..."}
                  </span>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="bg-ink/10" />

              {/* التنقل */}
              <DropdownMenuGroup>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link
                    href="/platform/settings"
                    onClick={handleClick}
                    className="flex items-center gap-2"
                  >
                    <Settings className="size-4 text-ink-soft" />
                    <span>الإعدادات</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="bg-ink/10" />

              <DropdownMenuItem
                onClick={handleClick}
                className="cursor-pointer text-red-500 focus:bg-red-500/10 focus:text-red-500"
              >
                <LogOut className="ml-2 size-4" />
                <span>تسجيل الخروج</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Header
