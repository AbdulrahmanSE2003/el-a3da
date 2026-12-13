"use client"

import {
  LogOut,
  Moon,
  Settings,
  Sun,
  User2,
  Volume2,
  VolumeX,
} from "lucide-react"
import Link from "next/link"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useSound } from "@/lib/sounds"
import { useMounted } from "@/hooks/use-mounted"

interface UserDropdownProps {
  // NOTE delete this
  avatarSrc?: string
}

const UserDropdown = ({ avatarSrc }: UserDropdownProps) => {
  const { resolvedTheme, setTheme } = useTheme()
  const {
    settings: { enabled },
    setEnabled,
    play,
  } = useSound()
  const mounted = useMounted()

  const toggleTheme = (e: Event) => {
    e.preventDefault()
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
    play("uiClick")
  }

  const toggleSound = (e: Event) => {
    e.preventDefault()
    setEnabled(!enabled)
    if (!enabled) play("uiClick")
  }

  const handleClick = () => {
    play("uiClick")
  }

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onClick={handleClick}
          aria-label="قائمة الحساب والإعدادات"
          className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-ink-glow/50 bg-ink-soft/10 text-ink transition-colors hover:border-copper/50 focus-visible:ring-2 focus-visible:ring-copper focus-visible:outline-none"
        >
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt="صورة الحساب"
              className="size-full object-cover"
            />
          ) : (
            <User2 className="size-4" />
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-2xl border-ink/15 bg-paper"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm leading-none font-semibold text-ink">حسابي</p>
            <p className="text-xs text-ink-soft">تخصيص التجربة والإعدادات</p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-ink/10" />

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
            <span className="text-xs text-ink-soft">
              {mounted ? (resolvedTheme === "dark" ? "داكن" : "فاتح") : "..."}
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
            <span className="text-xs text-ink-soft">
              {mounted ? (enabled ? "مفعّل" : "مكتوم") : "..."}
            </span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-ink/10" />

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
          className="cursor-pointer text-red-600 focus:bg-red-500/10 focus:text-red-600"
        >
          <LogOut className="size-4" />
          <span>تسجيل الخروج</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown
