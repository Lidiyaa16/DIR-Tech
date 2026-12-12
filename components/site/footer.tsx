'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowUp, Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useLanguage } from '@/components/language-provider'
import { trackEvent } from '@/lib/analytics'
import { isValidEmail } from '@/lib/contact-validation'
import { CONTACT, localePath, switchLocalePath } from '@/lib/site-config'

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
  const { t, locale } = useLanguage()
  const pathname = usePathname() || '/'
  const [email, setEmail] = useState('')
  const [newsletterState, setNewsletterState] = useState<'idle' | 'submitting' | 'ok' | 'error'>('idle')

  const productLinks = [
    { href: localePath(locale, '/products/mela-erp'), label: t.nav.products },
    { href: localePath(locale, '/pricing'), label: t.nav.pricing },
    { href: localePath(locale, '/industries'), label: t.nav.industries },
    { href: localePath(locale, '/portal'), label: t.nav.portal },
  ]

  const companyLinks = [
    { href: localePath(locale, '/services'), label: t.nav.services },
    { href: localePath(locale, '/customers'), label: t.nav.customers },
    { href: localePath(locale, '/about'), label: t.nav.about },
    { href: localePath(locale, '/contact'), label: t.nav.contact },
  ]

  const resourceLinks = [
    { href: localePath(locale, '/resources'), label: t.nav.resources },
    { href: localePath(locale, '/support'), label: t.nav.support },
    { href: localePath(locale, '/status'), label: t.footer.status },
    { href: localePath(locale, '/privacy'), label: t.footer.privacy },
    { href: localePath(locale, '/terms'), label: t.footer.terms },
  ]

  const socials = [
    CONTACT.facebookHref ? { href: CONTACT.facebookHref, label: 'Facebook', icon: Facebook } : null,
    CONTACT.telegramHref ? { href: CONTACT.telegramHref, label: 'Telegram', icon: Send } : null,
    { href: CONTACT.whatsappHref, label: 'WhatsApp', icon: MessageCircle },
    CONTACT.linkedinHref ? { href: CONTACT.linkedinHref, label: 'LinkedIn', icon: Linkedin } : null,
  ].filter(Boolean) as { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[]

  async function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    if (!isValidEmail(email.trim()) || formData.get('consent') !== 'on') {
      setNewsletterState('error')
      return
    }
    setNewsletterState('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: 'newsletter', email: email.trim(), consent: true, locale }),
      })
      if (res.ok) {
        setNewsletterState('ok')
        setEmail('')
        trackEvent('form_submit', { intent: 'newsletter' })
      } else {
        setNewsletterState('error')
      }
    } catch {
      setNewsletterState('error')
    }
  }

  return (
    <footer className="relative border-t border-border/70 bg-lavender/65 pb-24 pt-16 text-foreground md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{t.footer.about}</p>

          <form onSubmit={handleNewsletter} className="mt-6 max-w-sm" noValidate>
            <label htmlFor="footer-newsletter" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
              {t.footer.newsletterTitle}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (newsletterState !== 'idle') setNewsletterState('idle')
                }}
                placeholder={t.footer.newsletterPlaceholder}
                aria-invalid={newsletterState === 'error' || undefined}
                className="h-10 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
              />
              <button
                type="submit"
                disabled={newsletterState === 'submitting'}
                className="h-10 shrink-0 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
              >
                {t.footer.newsletterCta}
              </button>
            </div>
            <label htmlFor="footer-newsletter-consent" className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <input
                id="footer-newsletter-consent"
                name="consent"
                type="checkbox"
                required
                className="mt-0.5 size-4 shrink-0 accent-primary"
              />
              <span>
                {t.footer.newsletterConsent}{' '}
                <Link href={localePath(locale, '/privacy')} className="font-semibold text-primary underline">
                  {t.footer.privacy}
                </Link>
                .
              </span>
            </label>
            <div aria-live="polite" className="mt-1.5 min-h-4 text-xs">
              {newsletterState === 'ok' && <span className="font-medium text-primary">{t.footer.newsletterSuccess}</span>}
              {newsletterState === 'error' && <span className="font-medium text-destructive">{t.footer.newsletterError}</span>}
            </div>
          </form>

          <ul className="mt-5 flex gap-2.5">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterList title={t.footer.productCol}>
          {productLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={CONTACT.productWebsiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {CONTACT.productDomain} ↗
            </a>
          </li>
        </FooterList>

        <FooterList title={t.footer.companyCol}>
          {companyLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2 font-display text-xs font-semibold uppercase tracking-wider text-foreground">
            {t.footer.resourcesCol}
          </li>
          {resourceLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterList>

        <FooterList title={t.footer.contactCol}>
          <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <a href={CONTACT.phoneHref} className="transition-colors hover:text-foreground">
              {CONTACT.phone}
            </a>
          </li>
          {CONTACT.email && <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-foreground">
              {CONTACT.email}
            </a>
          </li>}
          {CONTACT.companyDomain && <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{CONTACT.companyDomain}</span>
          </li>}
          {(locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn) && <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn}</span>
          </li>}
          <li className="pt-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold">
              <Link
                href={switchLocalePath(pathname, 'en')}
                lang="en"
                className={locale === 'en' ? 'text-primary underline' : 'text-muted-foreground hover:text-foreground'}
              >
                English
              </Link>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <Link
                href={switchLocalePath(pathname, 'am')}
                lang="am"
                className={locale === 'am' ? 'font-ethiopic text-primary underline' : 'font-ethiopic text-muted-foreground hover:text-foreground'}
              >
                አማርኛ
              </Link>
            </div>
          </li>
        </FooterList>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-border px-4 pt-6 sm:flex-row md:px-6">
        <p className="text-center text-xs text-muted-foreground sm:text-left">{t.footer.rights}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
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
      <h3 className="font-display text-sm font-semibold tracking-wide text-foreground">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  )
}
