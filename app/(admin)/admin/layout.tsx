import type { Metadata } from "next"
import { AdminShell } from "@/features/admin/components/admin-shell"
import { requireAdminPage } from "@/features/admin/server/auth"
import "./index.css"
import { SoundProvider } from "@/lib/sounds"

export const metadata: Metadata = {
  title: "لوحة المطوّر — القعدة",
  description: "لوحة تحكم داخلية لتطوير محتوى القعدة.",
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireAdminPage("/admin")

  return (
    <div className={``} data-app="admin">
      <SoundProvider>
        <AdminShell>{children}</AdminShell>
      </SoundProvider>
    </div>
  )
}
