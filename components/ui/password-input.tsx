"use client"

import { useState, type ComponentProps } from "react"
import { Eye, EyeOff } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "./input"

export function PasswordInput({
  className,
  disabled,
  ...props
}: Omit<ComponentProps<typeof Input>, "type">) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  const label = visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        disabled={disabled}
        className={cn("pr-12", className)}
      />
      <button
        type="button"
        disabled={disabled}
        aria-controls={props.id}
        aria-label={label}
        title={label}
        onClick={() => setVisible(value => !value)}
        className="absolute top-1/2 right-1 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-ink-soft hover:text-copper focus-visible:ring-2 focus-visible:ring-copper disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Icon aria-hidden="true" className="size-5" />
      </button>
    </div>
  )
}
