'use client'

import { Factory, GraduationCap, Hotel, Pill, Rocket, Store } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'

const ICONS = [Store, Hotel, Hotel, Factory, Pill, GraduationCap, Rocket]

export function Industries() {
  const { t } = useLanguage()

  return (
    <section className="border-y border-border/60 bg-lavender/65 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={t.industries.eyebrow} title={t.industries.title} />
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {t.industries.items.map((name, i) => {
            const Icon = ICONS[i]
            return (
              <li key={name}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="group flex h-full flex-col items-center gap-4 rounded-3xl border border-border/80 bg-card p-6 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/10">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-lavender text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-foreground">{name}</span>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
