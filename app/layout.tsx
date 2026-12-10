import "./globals.css"
import { Cairo, IBM_Plex_Mono } from "next/font/google"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { DarkModeWrapper } from "@/components/ui/dark-mode-gesture"
import { Metadata, Viewport } from "next"
import Loading from "./loading"

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700", "900"],
  variable: "--font-cairo",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "القعدة — كل قعدة وليها حكاية",
  description: "تطبيق ويب مصري اجتماعي للشلة على القهوة أو في أي قعدة.",
}

export const viewport: Viewport = {
  themeColor: "#0F0D0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={cn(
        "antialiased selection:bg-primary/30 selection:text-foreground",
        cairo.variable,
        ibmPlexMono.variable
      )}
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider>
          <DarkModeWrapper />
          {/* {children} */}
          <Loading />
        </ThemeProvider>
      </body>
    </html>
  )
}
