'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { LogIn, Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useLanguage } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'
import { trackEvent } from '@/lib/analytics'
import { CONTACT, localePath, switchLocalePath } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { t, locale } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)

  const links = [
    { href: localePath(locale, '/products/mela-erp'), label: t.nav.products },
    { href: localePath(locale, '/pricing'), label: t.nav.pricing },
    { href: localePath(locale, '/services'), label: t.nav.services },
    { href: localePath(locale, '/industries'), label: t.nav.industries },
    { href: localePath(locale, '/resources'), label: t.nav.resources },
    { href: localePath(locale, '/about'), label: t.nav.about },
    { href: localePath(locale, '/support'), label: t.nav.support },
  ]

  const portalHref = CONTACT.portalHref || localePath(locale, '/portal')
  const isExternalPortal = Boolean(CONTACT.portalHref)
  const trialHref = `${localePath(locale, '/contact')}?intent=trial`
  const enSwitchHref = switchLocalePath(pathname, 'en')
  const amSwitchHref = switchLocalePath(pathname, 'am')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    // Keep the mobile menu closed when browser navigation changes the route.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false)
  }, [pathname])

  // Escape-to-close, body scroll lock, and accessible focus return
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => firstMobileLinkRef.current?.focus(), 40)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
        return
      }

      if (event.key === 'Tab') {
        const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable?.length) {
          event.preventDefault()
          menuBtnRef.current?.focus()
          return
        }

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const isActiveRoute = (href: string) => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/'
    const cleanHref = href.replace(/\/+$/, '') || '/'
    return cleanPath === cleanHref || (cleanHref !== '/' && cleanHref !== '/am' && cleanPath.startsWith(`${cleanHref}/`))
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          scrolled || open
            ? 'border-b border-border/80 bg-background/90 shadow-sm shadow-primary/5 backdrop-blur-xl'
            : 'border-b border-transparent bg-background/65 backdrop-blur-md',
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-20 md:px-6" aria-label="Main">
          <Link
            href={localePath(locale, '/')}
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Logo />
          </Link>

          <ul className="hidden items-center gap-0.5 rounded-full border border-border/60 bg-card/80 p-1 backdrop-blur-md xl:flex">
            {links.map((l) => {
              const active = isActiveRoute(l.href)
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-all',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20'
                        : 'text-foreground/80 hover:bg-secondary/70 hover:text-foreground',
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={toggleTheme} label={t.nav.theme} />

            <div
              role="group"
              aria-label={t.nav.language}
              className="flex h-10 items-center rounded-full border border-border bg-card p-1 text-xs font-semibold shadow-xs"
            >
              <Link
                href={enSwitchHref}
                lang="en"
                hrefLang="en"
                aria-current={locale === 'en' ? 'page' : undefined}
                className={cn(
                  'rounded-full px-2.5 py-1.5 transition-colors',
                  locale === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground/75 hover:text-foreground',
                )}
              >
                EN
              </Link>
              <Link
                href={amSwitchHref}
                lang="am"
                hrefLang="am"
                aria-current={locale === 'am' ? 'page' : undefined}
                className={cn(
                  'rounded-full px-2.5 py-1.5 font-ethiopic transition-colors',
                  locale === 'am' ? 'bg-primary text-primary-foreground' : 'text-foreground/75 hover:text-foreground',
                )}
              >
                አማ
              </Link>
            </div>

            {isExternalPortal ? (
              <a
                href={portalHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('portal_click', { source: 'navbar' })}
                className="hidden h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary md:inline-flex"
              >
                <LogIn className="size-4" aria-hidden="true" />
                {t.nav.portal}
              </a>
            ) : (
              <Link
                href={portalHref}
                onClick={() => trackEvent('portal_click', { source: 'navbar' })}
                className="hidden h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary md:inline-flex"
              >
                <LogIn className="size-4" aria-hidden="true" />
                {t.nav.portal}
              </Link>
            )}

            <Link
              href={trialHref}
              onClick={() => trackEvent('cta_click', { location: 'navbar', target: 'trial' })}
              className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
            >
              {t.nav.cta}
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-secondary xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open && (
          <div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background/98 px-4 pb-8 pt-4 backdrop-blur-xl xl:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l, idx) => {
                const active = isActiveRoute(l.href)
                return (
                  <li key={l.href}>
                    <Link
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        active ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-secondary',
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                )
              })}
              <li>
                <Link
                  href={localePath(locale, '/contact')}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-secondary"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {isExternalPortal ? (
                <a
                  href={portalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-semibold text-foreground"
                >
                  <LogIn className="size-4" aria-hidden="true" />
                  {t.nav.portal}
                </a>
              ) : (
                <Link
                  href={portalHref}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-semibold text-foreground"
                >
                  <LogIn className="size-4" aria-hidden="true" />
                  {t.nav.portal}
                </Link>
              )}

              <Link
                href={trialHref}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20"
              >
                {t.nav.cta}
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

function ThemeToggle({ theme, onToggle, label }: { theme: string; onToggle: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/80 shadow-xs transition-colors hover:border-primary/40 hover:bg-secondary hover:text-primary"
    >
      {theme === 'dark' ? <Sun className="size-4 text-gold-text" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  )
}
