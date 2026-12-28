'use client'

import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { PRICING_TIERS } from '@/lib/pricing'
import { localePath } from '@/lib/site-config'

export function PricingPreview({
  showFullPageLink = true,
}: {
  showFullPageLink?: boolean
}) {
  const { t, locale } = useLanguage()
  const p = t.pricingPreview

  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-b border-border/60 bg-background py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} sub={p.sub} />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => {
            return (
              <Reveal key={tier.id} delay={idx * 80} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg md:p-8">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">{tier.name[locale]}</h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tier.description[locale]}</p>

                    <div className="mt-6 border-y border-border/70 py-5">
                      <p className="font-display text-2xl font-extrabold text-primary">{tier.price[locale]}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{locale === 'am' ? 'አመታዊ ጥቅል' : 'Per year'}</p>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {tier.limits[locale].map((limit) => (
                        <li
                          key={limit}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground"
                        >
                          {limit}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 space-y-2.5">
                      {tier.features[locale].map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Check className="size-3.5" aria-hidden="true" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </article>
              </Reveal>
            )
          })}
        </div>

        {showFullPageLink && (
          <div className="mt-10 text-center">
            <Link
              href={localePath(locale, '/pricing')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              {p.fullPricingCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
