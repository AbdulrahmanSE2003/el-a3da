"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Check, Mail, Send } from "lucide-react"
import { useState } from "react"

import emptyIllustration from "@/public/images/illustrations/empty.png"

import { MotionArt } from "../shared/MotionArt"

const STORAGE_KEY = "qa3da-changelog-subscriber"

export default function SubscribeCard() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = email.trim()
    if (!value) return

    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // The preference still shows for this visit if storage is blocked.
    }

    setSubscribed(true)
  }

  return (
    <section className="px-6 pb-20 lg:px-10">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-copper/25 bg-gradient-to-br from-card via-card to-rose-gold/70 p-7 sm:p-10 dark:to-accent-theme/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-10 size-40 rounded-full bg-accent-theme/25 blur-2xl"
        />
        <MotionArt
          src={emptyIllustration}
          alt=""
          reveal={false}
          variant="sway"
          duration={7}
          sizes="128px"
          className="pointer-events-none absolute right-4 -bottom-2 hidden size-28 opacity-70 sm:block"
        />

        <div className="relative grid items-center gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              خليك متابع 👀
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-7 text-ink-soft">
              الإشعارات لسه مش مفعّلة. تقدر تحفظ إيميلك على جهازك، ولما نجهّز
              التنبيهات هنستخدمه — من غير رسايل مزعجة.
            </p>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {subscribed ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                role="status"
                aria-live="polite"
                className="flex items-center gap-3 rounded-2xl border border-copper/40 bg-card px-5 py-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-theme/25 text-copper">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <div className="text-right">
                  <p className="text-sm font-black text-ink">تم الحفظ ✓</p>
                  <p className="text-[11px] text-ink-soft">
                    محفوظ على جهازك لحد ما نفعّل الإشعارات.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row"
              >
                <label className="sr-only" htmlFor="changelog-email">
                  البريد الإلكتروني
                </label>

                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-soft/70" />
                  <input
                    id="changelog-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="اكتب إيميلك"
                    dir="ltr"
                    className="h-12 w-full rounded-full border border-border bg-card pr-11 pl-4 text-left text-sm font-bold text-ink placeholder:text-right placeholder:font-medium placeholder:text-ink-soft/60 focus-visible:border-copper focus-visible:ring-[3px] focus-visible:ring-copper/25 focus-visible:outline-none sm:w-56"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="dark:text-accent-theme-foreground inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-black text-background transition-colors hover:bg-ink/90 dark:bg-accent-theme dark:hover:bg-accent-theme/90"
                >
                  احفظ الإيميل
                  <Send className="size-3.5 -scale-x-100" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
