'use client'

import Link from 'next/link'
import { ArrowRight, Factory, GraduationCap, Hotel, Pill, Rocket, Store } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { localePath } from '@/lib/site-config'

const INDUSTRY_ICONS = {
  retail: Store,
  hotels: Hotel,
  manufacturing: Factory,
  pharmacy: Pill,
  education: GraduationCap,
  startups: Rocket,
} as const

export function Industries() {
  const { t, locale } = useLanguage()

  return (
    <section id="industries" className="scroll-mt-20 border-y border-border/60 bg-lavender/55 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={t.industries.eyebrow} title={t.industries.title} sub={t.industries.sub} />
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {t.industries.items.map((item, i) => {
            const Icon = INDUSTRY_ICONS[item.id as keyof typeof INDUSTRY_ICONS] ?? Store
            return (
              <li key={item.id}>
                <Reveal delay={i * 50} className="h-full">
                  <Link
                    href={localePath(locale, `/industries/${item.id}`)}
                    className="group flex h-full flex-col items-center justify-between gap-4 rounded-3xl border border-border/80 bg-card p-6 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-lavender text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-foreground">{item.name}</span>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href={localePath(locale, '/industries')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            {t.industries.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
