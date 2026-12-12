'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { localePath } from '@/lib/site-config'

const CONSENT_KEY = 'dir-privacy-notice-v1'

export function CookieNotice() {
  const { t, locale } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(CONSENT_KEY)) {
        // Consent is browser-only state; read it after hydration to avoid a server/client mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setVisible(true)
      }
    } catch {
      // ignore
    }
  }, [])

  if (!visible) return null

  return (
    <aside
      aria-label={t.cookieNotice.link}
      className="fixed bottom-20 left-4 right-4 z-30 max-w-md rounded-2xl border border-border bg-card/95 p-4 text-xs text-muted-foreground shadow-xl backdrop-blur-md md:bottom-5 md:left-5 md:right-auto"
    >
      <p className="leading-relaxed">
        {t.cookieNotice.text}{' '}
        <Link href={localePath(locale, '/privacy')} className="font-semibold text-primary underline underline-offset-2">
          {t.cookieNotice.link}
        </Link>
        .
      </p>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => {
            try {
              window.localStorage.setItem(CONSENT_KEY, '1')
            } catch {
              // ignore
            }
            setVisible(false)
          }}
          className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t.cookieNotice.dismiss}
        </button>
      </div>
    </aside>
  )
}
