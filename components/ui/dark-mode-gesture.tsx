"use client"

import { useTheme } from "next-themes"
import { useCallback, useEffect } from "react"

/**
 * Dark mode toggle via the D keyboard key.
 *
 * Listens for a "d" keypress document-wide (ignored while typing in an
 * input/textarea/select so it doesn't interfere with forms).
 */
export function DarkModeWrapper() {
  const { theme, setTheme } = useTheme()

  const toggle = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark")
  }, [theme, setTheme])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Don't toggle while the user is typing in a form field.
      const target = event.target as HTMLElement
      const isEditable =
        target.isContentEditable ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"

      if (isEditable) return

      if (event.key.toLowerCase() === "d") {
        event.preventDefault()
        toggle()
      }
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [toggle])

  return null
}
