'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, RefreshCw, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { WebPattern } from '@/components/web-pattern'
import { cn } from '@/lib/utils'

export function Hero() {
  const { t } = useLanguage()
  const d = t.hero.dashboard
  const [activeTabId, setActiveTabId] = useState<'sales' | 'inventory' | 'branches'>('sales')
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)

  const currentTab = d.tabs.find((tab) => tab.id === activeTabId) ?? d.tabs[0]

  return (
    <section id="top" className="relative -mt-16 overflow-hidden pt-16 md:-mt-20 md:pt-20">
      <div className="bg-hero-mesh absolute inset-0 -z-20" />
      <div className="bg-dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
      <WebPattern className="-right-40 -top-40 -z-10 size-[740px] opacity-[0.07] dark:opacity-[0.12] md:-right-16" />
      <WebPattern className="-bottom-60 -left-60 -z-10 size-[520px] opacity-[0.05] dark:opacity-[0.09]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 md:px-6 md:pb-28 md:pt-20 lg:grid-cols-12 lg:gap-12">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/90 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs backdrop-blur-sm">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-foreground md:text-6xl lg:text-[4.25rem]">
            {t.hero.title[0]}{' '}
            <span className="bg-gradient-to-r from-primary via-[#8b5cf6] to-gold bg-clip-text text-transparent">
              {t.hero.title[1]}
            </span>{' '}
            {t.hero.title[2]}
          </h1>

          <p className="mt-5 font-display text-lg font-semibold text-foreground/90 md:text-xl">{t.hero.tagline}</p>
          <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#services"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              {t.hero.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card/85 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-secondary/60 hover:text-primary"
            >
              {t.hero.secondary}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border/70 pt-6">
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-1000 lg:col-span-6">
          <div
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-gold/10 to-transparent blur-2xl dark:from-primary/30"
            aria-hidden="true"
          />

          <div className="rounded-3xl border border-border/90 bg-card/95 p-5 shadow-2xl shadow-primary/12 backdrop-blur-md md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-primary/40" />
                  <span className="size-2.5 rounded-full bg-primary/25" />
                  <span className="size-2.5 rounded-full bg-gold" />
                </div>
                <p className="text-xs font-semibold text-foreground/85">{d.title}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {d.live}
              </span>
            </div>

            <div className="mt-4 flex gap-1.5 rounded-2xl bg-lavender p-1" role="tablist" aria-label={d.title}>
              {d.tabs.map((tab) => {
                const isSelected = tab.id === currentTab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTabId(tab.id as 'sales' | 'inventory' | 'branches')
                      setHoveredBar(null)
                    }}
                    className={cn(
                      'flex-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                      isSelected
                        ? 'bg-card text-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {currentTab.kpis.map((s) => (
                <div key={s.label} className="rounded-2xl border border-border/60 bg-lavender/70 p-3">
                  <p className="text-[11px] font-medium text-muted-foreground">{s.label}</p>
                  <p className="mt-1 font-display text-lg font-bold tabular-nums text-foreground md:text-xl">
                    {s.value}{' '}
                    {s.unit && <span className="text-[10px] font-semibold text-primary">{s.unit}</span>}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-border/80 bg-background/60 p-4">
              <div className="flex h-36 items-end gap-2 md:h-44">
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
                          'pointer-events-none mb-1.5 rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-semibold text-background shadow-sm transition-opacity',
                          isHovered || isLast ? 'opacity-100' : 'opacity-0',
                        )}
                      >
                        {currentTab.barValues[i]}
                      </span>
                      <div
                        className={cn(
                          'w-full rounded-t-lg transition-all duration-500',
                          isLast || isHovered
                            ? 'bg-gradient-to-t from-primary to-[#9d7af0]'
                            : 'bg-primary/25 hover:bg-primary/50',
                        )}
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  )
                })}
              </div>
              <div className="mt-2.5 flex justify-between text-[10px] font-medium text-muted-foreground">
                {d.months.map((m) => (
                  <span key={m} className="flex-1 text-center">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-lavender/70 p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-xs">
                  <RefreshCw className="size-4" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold text-foreground">{d.synced}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-lavender/70 p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-gold shadow-xs">
                  <TrendingUp className="size-4" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold text-foreground">{d.automated}</p>
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border bg-card/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md md:block"
            aria-hidden="true"
          >
            <pre className="font-mono text-[11px] leading-relaxed text-foreground/85">
              <span className="text-primary">const</span> growth = <span className="text-gold">automate</span>(business)
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
