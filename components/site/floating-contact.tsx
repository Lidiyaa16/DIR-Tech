'use client'

import { MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { trackEvent } from '@/lib/analytics'
import { CONTACT } from '@/lib/site-config'

export function FloatingContact() {
  const { t } = useLanguage()

  return (
    <>
      <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-2 gap-3 rounded-full border border-border/80 bg-card/90 p-1.5 shadow-2xl shadow-primary/20 backdrop-blur-xl md:hidden">
        <a
          href={CONTACT.phoneHref}
          onClick={() => trackEvent('phone_click', { location: 'floating_mobile' })}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
        >
          <Phone className="size-4" aria-hidden="true" />
          {t.floating.call}
        </a>
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'floating_mobile' })}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#146c3a] text-sm font-semibold text-white transition-colors hover:bg-[#10582f]"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {t.floating.whatsapp}
        </a>
      </div>

      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_desktop' })}
        className="fixed bottom-5 right-5 z-40 hidden h-11 items-center gap-2 rounded-full bg-[#146c3a] px-4 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#10582f] md:inline-flex"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {t.floating.desktopSupport}
      </a>
    </>
  )
}
