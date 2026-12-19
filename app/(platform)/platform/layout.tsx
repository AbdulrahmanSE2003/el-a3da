import { Qa3daThemeProvider } from "@/components/qa3da-theme-provider"
import { ReactNode } from "react"

import "./index.css"
import "./themes.css"
import { SoundProvider } from "@/lib/sounds"
import { ContentSyncBootstrap } from "@/lib/content/sync-bootstrap"
import { AuthSessionObserver } from "@/components/auth/auth-session-observer"

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <section
      className="platform-theme min-h-screen bg-background text-foreground"
      data-app="platform"
    >
      <ContentSyncBootstrap />
      <AuthSessionObserver />
      <Qa3daThemeProvider>
        <SoundProvider>{children}</SoundProvider>
      </Qa3daThemeProvider>
    </section>
  )
}