'use client'

import { Target } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'

export function About() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:border-primary/30 dark:bg-primary/15">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {a.eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {a.title}
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-[17px]">{a.story}</p>
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-6">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-lavender/80 p-7 shadow-sm">
            <div className="absolute right-0 top-0 h-1 w-full bg-gradient-to-r from-primary via-[#9d7af0] to-gold" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Target className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">{a.missionLabel}</h3>
            </div>
            <p className="mt-4 leading-relaxed text-foreground/85">{a.mission}</p>
          </div>

          <dl className="grid grid-cols-3 gap-4">
            {a.stats.map((s) => (
              <div key={s.label} className="rounded-3xl border border-border bg-card p-5 text-center shadow-xs transition-colors hover:border-primary/30">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold tabular-nums text-primary md:text-4xl">{s.value}</dd>
                <dd className="mt-1.5 text-xs font-medium text-muted-foreground md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
