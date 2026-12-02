'use client'

import { ArrowRight } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'

export function Faq() {
  const { t } = useLanguage()

  return (
    <section className="border-y border-border/60 bg-lavender/65 py-20 md:py-28">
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
            <a href="#contact" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              {t.faq.ctaLink}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
