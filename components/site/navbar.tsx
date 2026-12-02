'use client'

import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useLanguage } from '@/components/language-provider'
import { useTheme } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

const SECTION_IDS = ['services', 'products', 'process', 'about', 'contact'] as const

export function Navbar() {
  const { t, locale, toggle } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')

  const navigateToSection = (href: string) => {
    setOpen(false)
    const id = href.replace('#', '')
    requestAnimationFrame(() => {
      const section = id === 'top' ? document.body : document.getElementById(id)
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 220) {
        setActive('')
        return
      }
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActive('#contact')
        return
      }
      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 180) {
          current = `#${id}`
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#products', label: t.nav.products },
    { href: '#process', label: t.nav.process },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-border/80 bg-background/85 shadow-sm shadow-primary/5 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6" aria-label="Main">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
          onClick={(event) => {
            event.preventDefault()
            navigateToSection('#top')
          }}
        >
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-border/60 bg-card/70 p-1 backdrop-blur-md lg:flex">
          {links.map((l) => {
            const isActive = active === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToSection(l.href)
                  }}
                  className={cn(
                    'relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                      : 'text-foreground/75 hover:bg-secondary/70 hover:text-foreground',
                  )}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} label={t.nav.theme} />
          <LanguageToggle locale={locale} onToggle={toggle} label={t.nav.language} />
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-secondary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToSection(l.href)
                  }}
                  className={cn(
                    'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                    active === l.href ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-secondary',
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              navigateToSection('#contact')
            }}
            className="mt-4 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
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
      {theme === 'dark' ? <Sun className="size-4 text-gold" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  )
}

function LanguageToggle({ locale, onToggle, label }: { locale: string; onToggle: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="flex h-10 items-center rounded-full border border-border bg-card p-1 text-xs font-semibold shadow-xs"
    >
      <span
        className={cn(
          'rounded-full px-2.5 py-1.5 transition-colors',
          locale === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground/70 hover:text-foreground',
        )}
      >
        EN
      </span>
      <span
        lang="am"
        className={cn(
          'rounded-full px-2.5 py-1.5 font-ethiopic transition-colors',
          locale === 'am' ? 'bg-primary text-primary-foreground' : 'text-foreground/70 hover:text-foreground',
        )}
      >
        አማ
      </span>
    </button>
  )
}
