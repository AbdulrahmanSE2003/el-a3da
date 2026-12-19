import { RecoveryLayout } from "@/features/auth/components/recovery-layout"
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form"

export default function VerifyEmailPage() {
  return (
    <RecoveryLayout stamp="VERIFY">
      <VerifyEmailForm />
    </RecoveryLayout>
  )
}
