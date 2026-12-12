'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, RefreshCw, ShieldCheck, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { WebPattern } from '@/components/web-pattern'
import { trackEvent } from '@/lib/analytics'
import { localePath } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type TabId = 'sales' | 'inventory' | 'branches'

export function Hero() {
  const { t, locale } = useLanguage()
  const d = t.hero.dashboard
  const [activeTabId, setActiveTabId] = useState<TabId>('sales')
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const currentTab = d.tabs.find((tab) => tab.id === activeTabId) ?? d.tabs[0]

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = d.tabs.length
    let nextIndex: number | null = null
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = count - 1

    if (nextIndex !== null) {
      e.preventDefault()
      const nextTab = d.tabs[nextIndex]
      setActiveTabId(nextTab.id as TabId)
      setHoveredBar(null)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="bg-hero-mesh absolute inset-0 -z-20" />
      <div className="bg-dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
      <WebPattern className="-right-40 -top-40 -z-10 size-[680px] opacity-[0.06] dark:opacity-[0.11] md:-right-16" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-12">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/90 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs backdrop-blur-sm">
            <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-5 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.55rem]">
            {t.hero.title[0]}{' '}
            <span className="bg-gradient-to-r from-primary via-[#8b5cf6] to-gold bg-clip-text text-transparent">
              {t.hero.title[1]}
            </span>{' '}
            {t.hero.title[2]}
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-foreground/90 md:text-xl">{t.hero.tagline}</p>
          <p className="mt-3 max-w-[60ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`${localePath(locale, '/contact')}?intent=trial`}
              onClick={() => trackEvent('cta_click', { location: 'hero', target: 'trial' })}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              {t.hero.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
              onClick={() => trackEvent('cta_click', { location: 'hero', target: 'demo' })}
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card/90 px-6 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-secondary/60 hover:text-primary"
            >
              {t.hero.secondary}
            </Link>
            <Link
              href={localePath(locale, '/products/mela-erp')}
              className="inline-flex h-12 items-center justify-center rounded-full px-4 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {t.hero.exploreMela}
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border/70 pt-6">
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-foreground/85">
                <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-1000 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-primary/10">
            {/* Browser / device chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-lavender/70 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-primary/45" />
                  <span className="size-2.5 rounded-full bg-primary/25" />
                  <span className="size-2.5 rounded-full bg-gold" />
                </div>
                <p className="text-xs font-semibold text-foreground">{d.title}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-gold-text">
                  {d.sampleBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                  {d.live}
                </span>
              </div>
            </div>

            <div className="p-5 md:p-6">
              <div className="flex gap-1.5 rounded-2xl bg-lavender p-1" role="tablist" aria-label={d.title}>
                {d.tabs.map((tab, idx) => {
                  const isSelected = tab.id === currentTab.id
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el
                      }}
                      id={`hero-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`hero-panel-${tab.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onKeyDown={(e) => onTabKeyDown(e, idx)}
                      onClick={() => {
                        setActiveTabId(tab.id as TabId)
                        setHoveredBar(null)
                      }}
                      className={cn(
                        'flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition-all',
                        isSelected ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div
                id={`hero-panel-${currentTab.id}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${currentTab.id}`}
                tabIndex={0}
              >
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {currentTab.kpis.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border/70 bg-lavender/65 p-3">
                      <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
                      <p className="mt-1 font-display text-base font-bold tabular-nums text-foreground sm:text-lg">
                        {s.value}{' '}
                        {s.unit && <span className="text-xs font-semibold text-primary">{s.unit}</span>}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-border/80 bg-background/70 p-4">
                  <div className="flex h-36 items-end gap-2 md:h-40">
                    {currentTab.bars.map((h, i) => {
                      const isLast = i === currentTab.bars.length - 1
                      const isHovered = hoveredBar === i
                      return (
                        <div
                          key={i}
                          onMouseEnter={() => setHoveredBar(i)}
                          onMouseLeave={() => setHoveredBar(null)}
                          className="group relative flex h-full flex-1 flex-col items-center justify-end"
                        >
                          <span
                            className={cn(
                              'pointer-events-none mb-1.5 rounded-md bg-foreground px-1.5 py-0.5 text-xs font-semibold text-background shadow-sm transition-opacity',
                              isHovered || isLast ? 'opacity-100' : 'opacity-0',
                            )}
                          >
                            {currentTab.barValues[i]}
                          </span>
                          <div
                            className={cn(
                              'w-full rounded-t-lg transition-all duration-500',
                              isLast || isHovered
                                ? 'bg-gradient-to-t from-primary to-[#8b5cf6]'
                                : 'bg-primary/25 hover:bg-primary/50',
                            )}
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-2.5 flex justify-between text-xs font-medium text-muted-foreground">
                    {d.axisLabels.map((m) => (
                      <span key={m} className="flex-1 text-center">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-lavender/65 p-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-xs">
                    <RefreshCw className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-foreground">{d.synced}</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-lavender/65 p-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-gold-text shadow-xs">
                    <TrendingUp className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-foreground">{d.automated}</p>
                </div>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                {locale === 'am'
                  ? 'ከላይ የሚታዩት አሃዞች የሲስተሙን እይታ ለማሳየት የተቀመጡ ናሙናዎች ናቸው።'
                  : 'Figures above are illustrative sample values showing how Mela ERP organizes branch activity.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
