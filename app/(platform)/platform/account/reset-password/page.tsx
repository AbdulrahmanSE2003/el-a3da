import { RecoveryLayout } from "@/features/auth/components/recovery-layout"
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form"

export default function ResetPasswordPage() {
  return (
    <RecoveryLayout stamp="RESET">
      <ResetPasswordForm />
    </RecoveryLayout>
  )
}
