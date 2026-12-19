"use client"

import { usePlayerSession } from "@/lib/auth/client"
import Link from "next/link"
import { useSignOut } from "@/features/auth/hooks/use-sign-out"
import { StatePanel, StateLinkButton } from "@/components/ui/state-panel"
import { User } from "lucide-react"

export function AccountContent() {
  const { signOut, pending, error } = useSignOut()
  const authState = usePlayerSession()
  const isGuest = authState.status === "guest"

  return (
    <div className="mt-8 flex flex-col gap-6">
      {isGuest ? (
        <>
          <StatePanel
            icon={User}
            title="حسابك — اختياري وجاهز للجاي"
            description="اللعب شغال عادي من غير حساب. الحساب بيخلي مزايا جاية (زي مزامنة التقدم أو الإحصائيات) متاحة لما تحب، بس مش مطلوبة دلوقتي."
            tone="ink"
          >
            <StateLinkButton href="/platform/account/sign-in">
              تسجيل الدخول / إنشاء حساب
            </StateLinkButton>
            <StateLinkButton href="/platform">
              كمل كضيف
            </StateLinkButton>
          </StatePanel>
        </>
      ) : (
        <>
          <StatePanel
            icon={User}
            title="مسجل دخول"
            description={`بـ ${authState.identity.email}`}
            tone="copper"
          >
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/platform/account"
                className="text-sm font-medium text-copper underline"
              >
                إدارة الحساب
              </Link>
              <button
                disabled={pending} data-auth-pending={pending}
                onClick={signOut}
                className="text-sm font-medium text-danger-brand underline"
              >
                تسجيل الخروج
              </button>
              <Link
                href="/platform"
                className="text-sm font-medium text-ink-soft underline"
              >
                الرجوع للرئيسية
              </Link>
            </div>
          </StatePanel>
        </>
      )}
      {error && <p role="alert" className="text-sm text-danger-brand">{error}</p>}
    </div>
  )
}
