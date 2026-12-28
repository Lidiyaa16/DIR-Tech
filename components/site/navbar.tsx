'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useLanguage } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'
import { localePath, switchLocalePath } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { t, locale } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState('')
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)

  const links = [
    { href: localePath(locale, '/products/mela-erp'), label: t.nav.products },
    { href: localePath(locale, '/services'), label: t.nav.services },
    { href: localePath(locale, '/industries'), label: t.nav.industries },
    { href: localePath(locale, '/#about'), label: t.nav.about },
    { href: localePath(locale, '/support'), label: t.nav.support },
  ]

  const enSwitchHref = switchLocalePath(pathname, 'en')
  const amSwitchHref = switchLocalePath(pathname, 'am')

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash)
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [pathname])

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
    const cleanHref = href.split('#')[0].replace(/\/+$/, '') || '/'
    if (href.includes('#')) return cleanPath === cleanHref && currentHash === `#${href.split('#')[1]}`
    return cleanPath === cleanHref || (cleanHref !== '/' && cleanHref !== '/am' && cleanPath.startsWith(`${cleanHref}/`))
  }
  const startNowLabel = locale === 'am' ? 'አሁን ይጀምሩ' : 'START NOW'

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t.nav.skipToContent}
      </a>

      <header className="sticky top-3 z-50 h-16 px-3 sm:px-4">
        <nav
          className="mx-auto grid h-full w-full max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border-0 bg-transparent px-4 shadow-none backdrop-blur-0 sm:px-6 lg:gap-5 lg:px-8"
          aria-label="Main"
        >
          <Link
            href={localePath(locale, '/')}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Logo />
          </Link>

          <ul className="hidden justify-self-center items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = isActiveRoute(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center px-2 text-[15px] font-medium uppercase tracking-wide transition-colors after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform',
                      active
                        ? 'text-foreground after:scale-x-100'
                        : 'text-muted-foreground hover:text-foreground hover:after:scale-x-100',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center justify-self-end gap-2 sm:gap-3">
            <div
              role="group"
              aria-label={t.nav.language}
              className="hidden h-9 items-center rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold sm:flex"
            >
              <Link
                href={enSwitchHref}
                lang="en"
                hrefLang="en"
                aria-current={locale === 'en' ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-8 items-center rounded-sm px-2.5 transition-colors',
                  locale === 'en' ? 'rounded-full bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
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
                  'inline-flex min-h-8 items-center rounded-sm px-2.5 font-ethiopic transition-colors',
                  locale === 'am' ? 'rounded-full bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                አማ
              </Link>
            </div>

            <ThemeToggle
              theme={theme}
              onToggle={toggleTheme}
              label={t.nav.theme}
              className="size-10 rounded-full border border-border/80 bg-background/20 text-primary hover:bg-primary/10 hover:text-primary"
            />

            <Link
              href={localePath(locale, '/contact')}
              className="hidden h-11 items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-primary xl:inline-flex"
            >
              {startNowLabel}
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel text-foreground hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          className="fixed inset-x-3 top-[4.75rem] z-40 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-2xl border border-border bg-background px-4 py-7 shadow-[0_20px_42px_rgba(0,0,0,0.55)] sm:inset-x-4 lg:hidden"
        >
          <div className="mx-auto max-w-[1200px]">
            <ul className="flex flex-col">
              {links.map((link, index) => {
                const active = isActiveRoute(link.href)
                return (
                  <li key={link.href} className="border-b border-border">
                    <Link
                      ref={index === 0 ? firstMobileLinkRef : undefined}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-14 items-center text-base font-semibold uppercase tracking-wide',
                        active ? 'text-primary' : 'text-muted-foreground',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  role="group"
                  aria-label={t.nav.language}
                  className="flex h-11 items-center rounded-md border border-border bg-panel p-1 text-xs font-semibold"
                >
                  <Link href={enSwitchHref} lang="en" hrefLang="en" className={cn('inline-flex min-h-8 items-center rounded-sm px-2.5', locale === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}>
                    EN
                  </Link>
                  <Link href={amSwitchHref} lang="am" hrefLang="am" className={cn('inline-flex min-h-8 items-center rounded-sm px-2.5 font-ethiopic', locale === 'am' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}>
                    አማ
                  </Link>
                </div>
              </div>
              <Link
                href={localePath(locale, '/contact')}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center gap-2 font-bold text-gold"
              >
                {startNowLabel}
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function ThemeToggle({
  theme,
  onToggle,
  label,
  className,
}: {
  theme: string
  onToggle: () => void
  label: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-md border border-border bg-panel text-foreground transition-colors hover:border-primary hover:text-primary',
        className,
      )}
    >
      {theme === 'dark' ? <Sun className="size-4 text-gold" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  )
}
