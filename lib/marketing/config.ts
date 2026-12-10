/**
 * Single source of truth for marketing destinations and labels.
 *
 * The Android APK is distributed directly. Its URL is supplied by the owner via
 * `NEXT_PUBLIC_ANDROID_APK_URL`; no URL is invented here. Until it is provided,
 * download actions point at the `/download#android` section, which explains the
 * installation instead of pretending a file is available.
 */
export const MARKETING_LINKS = {
  play: "/platform",
  download: "/download",
  about: "/about",
  changelog: "/changelog",
  privacy: "/privacy",
  terms: "/terms",
  games: "/platform/games",
  faq: "/download#faq",
  feedback: "/platform/feedback",
  androidSection: "/download#android",
} as const

export const CTA_LABELS = {
  play: "ابدأ القعدة",
  download: "حمّل التطبيق",
  androidDownload: "حمّل التطبيق للأندرويد",
  webTrial: "جرّب على الويب",
} as const

const configuredApkUrl = process.env.NEXT_PUBLIC_ANDROID_APK_URL?.trim()

export const ANDROID_APK_URL =
  configuredApkUrl && /^(https?:\/\/|\/)/.test(configuredApkUrl)
    ? configuredApkUrl
    : null

/** True when the owner has supplied a real APK destination. */
export const HAS_ANDROID_APK = ANDROID_APK_URL !== null

/** Where a download CTA should go today. */
export const ANDROID_DOWNLOAD_HREF =
  ANDROID_APK_URL ?? MARKETING_LINKS.androidSection
