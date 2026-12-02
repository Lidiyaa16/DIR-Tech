'use client'

import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { cn } from '@/lib/utils'

type Step = { title: string; desc: string }

function StepRow({ label, steps, variant }: { label: string; steps: Step[]; variant: 'violet' | 'light' }) {
  const isViolet = variant === 'violet'

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-border" aria-hidden="true" />
        <h3 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</h3>
        <span className="h-px w-8 bg-border" aria-hidden="true" />
      </div>
      <ol className="mt-7 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <Reveal delay={i * 100} className="h-full">
              <div
                className={cn(
                  'h-full rounded-3xl p-7 transition-all duration-300',
                  isViolet
                    ? 'border border-primary/30 bg-gradient-to-br from-primary to-[#5629b8] text-primary-foreground shadow-lg shadow-primary/20'
                    : 'border border-border bg-card text-foreground shadow-sm hover:border-primary/30',
                )}
              >
                <span
                  className={cn(
                    'flex size-10 items-center justify-center rounded-full font-mono text-sm font-bold',
                    isViolet ? 'bg-white/15 text-white ring-1 ring-white/25' : 'bg-lavender text-primary',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-5 font-display text-xl font-bold">{s.title}</p>
                <p className={cn('mt-2 text-sm leading-relaxed', isViolet ? 'text-white/85' : 'text-muted-foreground')}>
                  {s.desc}
                </p>
              </div>
            </Reveal>
            {i < steps.length - 1 && (
              <span
                className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm md:flex"
                aria-hidden="true"
              >
                <ArrowRight className="size-4" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Process() {
  const { t } = useLanguage()

  return (
    <section id="process" className="scroll-mt-20 border-y border-border/60 bg-lavender/65 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />
        <div className="mt-14 flex flex-col gap-14">
          <StepRow label={t.process.growthLabel} steps={t.process.growth} variant="violet" />
          <StepRow label={t.process.deliveryLabel} steps={t.process.delivery} variant="light" />
        </div>
      </div>
    </section>
  )
}
