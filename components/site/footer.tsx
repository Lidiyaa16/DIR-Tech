'use client'

import { ArrowUp, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Logo } from '@/components/logo'
import { WebPattern } from '@/components/web-pattern'
import { useLanguage } from '@/components/language-provider'
import { CONTACT } from '@/lib/i18n'

function Facebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 8V6.5c0-.8.2-1.5 1.5-1.5H17V2h-2.5C11.6 2 11 4 11 6v2H9v3h2v11h3V11h2.6l.4-3z" />
    </svg>
  )
}

function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h2.9v1.7c.5-.9 1.7-2 3.6-2 3.4 0 4.5 2 4.5 5.4V21h-3v-6.2c0-1.6-.3-3-2-3s-2.3 1.3-2.3 3V21H9z" />
    </svg>
  )
}

export function Footer() {
  const { t } = useLanguage()

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#products', label: t.nav.products },
    { href: '#process', label: t.nav.process },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ]

  const socials = [
    { href: 'https://facebook.com', label: 'Facebook', icon: Facebook },
    { href: CONTACT.telegramHref, label: 'Telegram', icon: Send },
    { href: 'https://linkedin.com', label: 'LinkedIn', icon: Linkedin },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0d081d] pb-24 pt-16 text-white md:pb-10">
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
      <WebPattern className="-bottom-40 -right-40 size-[560px] text-white opacity-[0.05]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">{t.footer.about}</p>
          <ul className="mt-6 flex gap-2.5">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterList title={t.footer.quickLinks}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-white/70 transition-colors hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </FooterList>

        <FooterList title={t.footer.servicesTitle}>
          {t.services.items.map((s) => (
            <li key={s.title}>
              <a href="#services" className="text-sm text-white/70 transition-colors hover:text-gold">
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <a
              href={CONTACT.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 transition-colors hover:text-gold"
            >
              {t.products.melaTitle}
            </a>
          </li>
        </FooterList>

        <FooterList title={t.footer.contactTitle}>
          <li className="flex items-center gap-2.5 text-sm text-white/75">
            <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
            <a href={CONTACT.phoneHref} className="transition-colors hover:text-white">
              {CONTACT.phone}
            </a>
          </li>
          <li className="flex items-center gap-2.5 text-sm text-white/75">
            <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-white">
              {CONTACT.email}
            </a>
          </li>
          <li className="flex items-center gap-2.5 text-sm text-white/75">
            <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
            {t.contact.details.locationValue}
          </li>
        </FooterList>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 pt-6 sm:flex-row md:px-6">
        <p className="text-center text-xs text-white/55 sm:text-left">{t.footer.rights}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-gold/50 hover:text-gold"
        >
          {t.footer.backToTop}
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold tracking-wide text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-3">{children}</ul>
    </div>
  )
}
