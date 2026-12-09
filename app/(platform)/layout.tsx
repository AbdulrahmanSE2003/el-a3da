import { Qa3daThemeProvider } from "@/components/qa3da-theme-provider"
import { ReactNode } from "react"

import "./index.css"
import "./themes.css"

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <section
      className="platform-theme min-h-screen bg-background text-foreground"
      data-app="platform"
    >
      <Qa3daThemeProvider>{children}</Qa3daThemeProvider>
    </section>
  )
}
