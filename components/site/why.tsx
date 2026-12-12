'use client'

import { Gauge, LineChart, Rocket, Settings2 } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'

const ICONS = [Gauge, Settings2, LineChart, Rocket]

export function Why() {
  const { t } = useLanguage()

  return (
    <section id="why" className="scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} sub={t.why.sub} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((item, i) => {
            const Icon = ICONS[i] ?? Rocket
            return (
              <Reveal key={item.title} delay={i * 70} className="h-full">
                <div className="group h-full rounded-3xl border border-border/80 bg-card p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-lavender/45 hover:shadow-lg hover:shadow-primary/10">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/15 bg-lavender text-primary shadow-xs transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
