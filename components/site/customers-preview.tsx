'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { INDUSTRY_CASE_PROFILES, VERIFIED_CLIENTS, VERIFIED_TESTIMONIALS } from '@/lib/customers'
import { localePath } from '@/lib/site-config'

export function CustomersPreview() {
  const { t, locale } = useLanguage()
  const c = t.customersSection

  return (
    <section id="customers" className="scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} sub={c.sub} />

        {VERIFIED_CLIENTS.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 rounded-3xl border border-border bg-card p-6">
            {VERIFIED_CLIENTS.map((client) => (
              <div key={client.name} className="px-4 py-2 text-sm font-semibold text-foreground/85">
                {client.name}
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {INDUSTRY_CASE_PROFILES.map((profile, idx) => (
            <Reveal key={profile.id} delay={idx * 80} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-sm">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {profile.industry[locale]}
                    </span>
                    {profile.isIllustrativeProfile && (
                      <span className="rounded-full border border-gold/40 bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-gold-text">
                        {c.profileBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{profile.title[locale]}</h3>

                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {c.challengeLabel}
                      </p>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{profile.challenge[locale]}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {c.solutionLabel}
                      </p>
                      <p className="mt-1 leading-relaxed text-foreground/90">{profile.solution[locale]}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-border/80 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.outcomesLabel}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {profile.outcomes[locale].map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {VERIFIED_TESTIMONIALS.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <blockquote key={item.author} className="rounded-3xl border border-border bg-lavender/50 p-7">
                <Quote className="size-6 text-primary" aria-hidden="true" />
                <p className="mt-3 text-base leading-relaxed text-foreground">&ldquo;{item.quote[locale]}&rdquo;</p>
                <footer className="mt-4 text-sm font-semibold text-foreground">
                  {item.author} · <span className="font-normal text-muted-foreground">{item.role[locale]}, {item.company}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href={localePath(locale, '/customers')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            {c.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
