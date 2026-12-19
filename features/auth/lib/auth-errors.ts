/** Only display local copy, even when the provider returns a technical message. */
export function authError(error: unknown, fallback: string): string {
  if (!error || typeof error !== "object") return fallback
  if (error instanceof TypeError ||
      ("status" in error && typeof error.status === "number" && error.status >= 500) ||
      ("code" in error && error.code === "AUTH_UNAVAILABLE")) {
    return "الخدمة غير متاحة حاليًا. جرّب تاني بعد شوية."
  }
  if ("status" in error && error.status === 429) {
    return "محاولات كتير. جرّب تاني بعد شوية."
  }
  if (!("code" in error)) return fallback
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
    case "invalid_credentials":
      return "البريد الإلكتروني أو كلمة المرور غير صحيحة"
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
    case "user_already_exists":
      return "لو عندك حساب، سجّل الدخول أو استعد كلمة المرور."
    case "PASSWORD_TOO_SHORT":
      return "كلمة المرور لازم تكون 8 حروف على الأقل"
    case "INVALID_OTP":
      return "الكود غير صحيح"
    case "OTP_EXPIRED":
      return "انتهت صلاحية الكود. اطلب كود جديد."
    case "INVALID_TOKEN":
      return "الرابط غير صالح أو انتهت صلاحيته"
    default:
      return fallback
  }
}
