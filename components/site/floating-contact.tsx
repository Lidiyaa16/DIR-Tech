'use client'

import { MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { CONTACT } from '@/lib/i18n'

export function FloatingContact() {
  const { t } = useLanguage()

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-2 gap-3 rounded-full border border-border/80 bg-card/85 p-1.5 shadow-2xl shadow-primary/20 backdrop-blur-xl md:hidden">
      <a
        href={CONTACT.phoneHref}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
      >
        <Phone className="size-4" aria-hidden="true" />
        {t.floating.call}
      </a>
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1E8E4E] text-sm font-semibold text-white"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {t.floating.whatsapp}
      </a>
    </div>
  )
}
