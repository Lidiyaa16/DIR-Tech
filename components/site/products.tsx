'use client'

import { ArrowRight, ArrowUpRight, BarChart3, Bell, Building2, Layers, ShoppingCart, Smartphone, Sparkles, WifiOff } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { WebPattern } from '@/components/web-pattern'
import { CONTACT } from '@/lib/i18n'

const BENEFIT_ICONS = [BarChart3, ShoppingCart, Bell, Building2, WifiOff, Smartphone]

export function Products() {
  const { t } = useLanguage()
  const p = t.products

  return (
    <section id="products" className="scroll-mt-20 border-y border-border/60 bg-lavender/65 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <article className="relative h-full overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-lavender to-card p-8 text-foreground shadow-xl shadow-primary/5 md:p-10">
              <div className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/8 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-24 -left-24 size-64 rounded-full bg-gold/8 blur-3xl" aria-hidden="true" />
              <WebPattern className="-bottom-36 -right-36 size-[420px] text-primary opacity-[0.04]" />

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft px-3.5 py-1 text-xs font-semibold text-foreground">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      {p.featured}
                    </p>
                    <div className="flex items-center gap-4">
                      {p.highlights.map((h) => (
                        <div key={h.label} className="text-right">
                          <span className="block font-display text-sm font-bold text-foreground">{h.value}</span>
                          <span className="block text-[11px] text-muted-foreground">{h.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{p.melaTitle}</h3>
                  <p className="mt-2 text-lg font-semibold text-primary">{p.melaTagline}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{p.melaDesc}</p>

                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {p.benefits.map((b, i) => {
                      const Icon = BENEFIT_ICONS[i]
                      return (
                        <li
                          key={b}
                          className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/80 p-3.5 shadow-xs transition-colors hover:border-primary/25 hover:bg-card"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-medium text-foreground">{b}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={CONTACT.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    {p.visit}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      window.dispatchEvent(new CustomEvent('dir:select-service', { detail: 'Mela ERP' }))
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-primary/25 bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-lavender"
                  >
                    {p.demo}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4">
            <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-lavender text-primary">
                    <Layers className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-gold-soft px-3 py-1 text-[11px] font-semibold text-gold">
                    {p.labEyebrow}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-foreground">{p.soonTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.soonDesc}</p>

                <ul className="mt-6 space-y-2.5 border-t border-border/80 pt-5">
                  {p.upcomingItems.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-foreground/85">
                      <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  window.dispatchEvent(new CustomEvent('dir:select-service', { detail: 'Software Development' }))
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/30 bg-lavender px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {p.labCta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
