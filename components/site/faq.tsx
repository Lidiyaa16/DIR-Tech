'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { localePath } from '@/lib/site-config'

export function Faq() {
  const { t, locale } = useLanguage()

  return (
    <section id="faq" className="scroll-mt-20 border-y border-border/60 bg-lavender/55 py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal className="mt-12">
          <Accordion className="gap-3">
            {t.faq.items.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`faq-${i}`}
                className="rounded-2xl border border-border/80 bg-card px-6 shadow-xs transition-colors not-last:border-b data-open:border-primary/35"
              >
                <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            {t.faq.ctaPrompt}{' '}
            <Link
              href={localePath(locale, '/contact')}
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              {t.faq.ctaLink}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
