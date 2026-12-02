'use client'

import { ArrowRight, Check, Code2, Globe, Lightbulb } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'

const ICONS = [Lightbulb, Globe, Code2]

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} sub={t.services.sub} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.services.items.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <Reveal key={s.id} delay={i * 100}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-lavender text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.desc}</p>

                  <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-border/80 pt-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm font-medium text-foreground/90">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`#contact?service=${encodeURIComponent(s.id)}`}
                    onClick={(e) => {
                      e.preventDefault()
                      window.dispatchEvent(new CustomEvent('dir:select-service', { detail: s.id }))
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    {t.services.inquire}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
