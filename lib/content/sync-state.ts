/**
 * حالة آخر فحص ناجح للنسخ من السيرفر.
 *
 * بنحفظ الطابع الزمني لآخر فحص ناجح عشان نمنع تكرار الطلبات على السيرفر
 * أكثر من مرة كل 24 ساعة per device. الفشل لا يُسجّل — لو فشل الفحص،
 * timestamp bleibt كما هو ويُعاد المحاولة في المرة القادمة.
 *
 * الملف client-only: أي محاولة استخدامه من السيرفر بترجّع no-op.
 */

const STORAGE_KEY = "qa3da-last-version-check"
const MIN_INTERVAL_MS = 24 * 60 * 60 * 1000 // 24 ساعة

/** 읽 last successful check timestamp from localStorage. */
export function readLastVersionCheck(): number {
  if (typeof window === "undefined" || !window.localStorage) return 0

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return 0
    const value = Number(raw)
    return Number.isFinite(value) ? value : 0
  } catch {
    return 0
  }
}

/** Write last successful check timestamp to localStorage. */
export function writeLastVersionCheck(timestamp: number): void {
  if (typeof window === "undefined" || !window.localStorage) return

  try {
    window.localStorage.setItem(STORAGE_KEY, String(timestamp))
  } catch {
    // لو التخزين غير متاح (private mode)، نتجاهل بهدوء.
  }
}

/** هل حان وقت فحص جديد؟ (أي مرّت 24 ساعة على آخر فحص ناجح) */
export function isVersionCheckDue(): boolean {
  const last = readLastVersionCheck()
  if (last === 0) return true // لم يُجرَ أي فحص من قبل
  return Date.now() - last >= MIN_INTERVAL_MS
}

/** كم المدة المتبقية حتى يسمح بالفحص التالي (بالمللي ثانية). */
export function timeUntilNextCheck(): number {
  const last = readLastVersionCheck()
  if (last === 0) return 0
  return Math.max(0, MIN_INTERVAL_MS - (Date.now() - last))
}
