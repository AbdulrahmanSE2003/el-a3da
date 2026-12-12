"use client"

/**
 * مشغّل المزامنة الصامت.
 *
 * بيبدأ المزامنة في تلات حالات بس:
 *   1. أول تشغيل (بعد ما الصفحة تبقى تفاعلية) — لو مرّت 24 ساعة على آخر فحص ناجح.
 *   2. لما التطبيق يرجع للواجهة بعد ما كان في الخلفية — بشرط respecter الفاصل 24 ساعة.
 *   3. لما الشبكة ترجع — بشرط respecter الفاصل 24 ساعة.
 *
 * ما بيتنفّذش أي polling أو timers، وما بيعرضش أي UI أو toast — الفشل
 * الصامت مقصود: اللاعب ما ينزعجش من مشكلة محتوى.
 *
 * الفاصل الأدنى بين فحصين ناجحين هو 24 ساعة per device. الفشل لا يُسجّل
 * ك فحص ناجح، وتُعاد المحاولة في المرة القادمة.
 */

import { useEffect } from "react"

import { syncContent } from "./sync"
import { isVersionCheckDue, writeLastVersionCheck } from "./sync-state"

/** أقل مدة بين مزامنة عند العودة للواجهة — يمنع رجّة التبديل السريع. */
const VISIBILITY_COOLDOWN_MS = 30_000

let lastVisibilitySyncAt = 0

export function ContentSyncBootstrap() {
  useEffect(() => {
    // 1) التشغيل الأول. بنأجّله لميكروتاسك عشان ما يتزاحمش مع أول رسم.
    const initial = setTimeout(() => {
      if (!isVersionCheckDue()) return
      void syncContent().then((result) => {
        if (result.ok) writeLastVersionCheck(Date.now())
      })
    }, 0)

    // 2) العودة للواجهة.
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") return

      const now = Date.now()
      if (now - lastVisibilitySyncAt < VISIBILITY_COOLDOWN_MS) return
      lastVisibilitySyncAt = now

      if (!isVersionCheckDue()) return
      void syncContent().then((result) => {
        if (result.ok) writeLastVersionCheck(Date.now())
      })
    }

    // 3) رجوع الشبكة. بنتجاهل تغييرات خروج الشبكة (offline event).
    const handleOnline = () => {
      if (!isVersionCheckDue()) return
      void syncContent({ force: true }).then((result) => {
        if (result.ok) writeLastVersionCheck(Date.now())
      })
    }

    document.addEventListener("visibilitychange", handleVisibility)
    window.addEventListener("online", handleOnline)

    return () => {
      clearTimeout(initial)
      document.removeEventListener("visibilitychange", handleVisibility)
      window.removeEventListener("online", handleOnline)
    }
  }, [])

  return null
}
