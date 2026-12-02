'use client'

import { Quote, Star } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'

export function Testimonials() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-xs transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-center justify-between">
                  <Quote className="size-7 text-primary/35" aria-hidden="true" />
                  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} className="size-4 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-5 flex-1 leading-relaxed text-foreground/85">{item.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border/80 pt-5">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-lavender text-xs font-bold text-primary"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{item.name}</span>
                    <span className="block text-xs text-muted-foreground">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">{t.testimonials.note}</p>
      </div>
    </section>
  )
}
