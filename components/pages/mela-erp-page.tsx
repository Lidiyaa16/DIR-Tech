import Link from 'next/link'
import { ArrowRight, Check, Play } from 'lucide-react'
import { AccentHeading } from '@/components/accent-heading'
import { PricingPreview } from '@/components/site/pricing-preview'
import { WebPattern } from '@/components/web-pattern'
import { getSoftwareJsonLd } from '@/lib/seo'
import { localePath, type Locale } from '@/lib/site-config'

const COPY = {
  en: {
    eyebrow: 'Featured product',
    intro: 'Mela ERP brings sales, inventory, finance, and HR together in one business system.',
    bookDemo: 'Book a demo',
    watchDemo: 'Watch demo',
    providesEyebrow: 'What it provides',
    providesTitle: 'Designed to support your everyday operations.',
    providesDescription:
      'Mela ERP reduces manual work, supports real-time operational tracking, and helps businesses make informed decisions.',
    benefits: [
      'Sales, inventory, finance, and HR in one system.',
      'Less manual work across everyday operations.',
      'Real-time operational tracking.',
      'Clearer information to support business decisions.',
    ],
    contactTitle: 'See how Mela ERP could support your business.',
    contactDescription: 'Talk with our team about Mela ERP and your business needs.',
    contactCta: 'Contact us about Mela ERP',
  },
  am: {
    eyebrow: 'ዋና ምርት',
    intro: 'መላ ኢአርፒ ሽያጭን፣ ክምችትን፣ ፋይናንስን እና የሰው ኃይልን በአንድ የንግድ ስርዓት ያገናኛል።',
    bookDemo: 'ማሳያ ይያዙ',
    watchDemo: 'ማሳያውን ይመልከቱ',
    providesEyebrow: 'የሚያቀርበው',
    providesTitle: 'ዕለታዊ የንግድ አሠራርን ለመደገፍ የተዘጋጀ።',
    providesDescription:
      'መላ ኢአርፒ የእጅ ስራን ይቀንሳል፣ የአሠራር ሂደቶችን በቅጽበት እንዲከታተሉ ያግዛል እና በመረጃ ላይ የተመሠረቱ ውሳኔዎችን ይደግፋል።',
    benefits: [
      'ሽያጭ፣ ክምችት፣ ፋይናንስ እና የሰው ኃይል በአንድ ስርዓት።',
      'በዕለታዊ ስራዎች የእጅ ስራን ይቀንሳል።',
      'የአሠራር ሂደቶችን በቅጽበት ይከታተሉ።',
      'የንግድ ውሳኔዎችን የሚደግፍ ግልጽ መረጃ።',
    ],
    contactTitle: 'መላ ኢአርፒ ንግድዎን እንዴት እንደሚደግፍ ይወቁ።',
    contactDescription: 'ስለ መላ ኢአርፒ እና ስለ ንግድዎ ፍላጎቶች ከቡድናችን ጋር ይነጋገሩ።',
    contactCta: 'ስለ መላ ኢአርፒ ያግኙን',
  },
} as const

export function MelaErpPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale]
  const softwareJsonLd = getSoftwareJsonLd(locale)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />

      <section className="relative isolate overflow-hidden border-b border-border pb-16 pt-28 md:pb-24 md:pt-36">
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <div className="hero-orbs absolute inset-0" />
          <WebPattern className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-background/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-background/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <AccentHeading
              as="h1"
              title="Mela ERP"
              accentWords={1}
              className="mt-6 text-balance font-display text-[clamp(3rem,7vw,6rem)] font-black leading-[1.1] text-foreground"
            />
            <p className="mt-5 max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">{copy.intro}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-gold px-7 text-sm font-bold text-black transition-all hover:brightness-110"
              >
                {copy.bookDemo}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href="#mela-dashboard"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-semibold text-black transition-colors hover:border-primary"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                </span>
                {copy.watchDemo}
              </a>
            </div>
          </div>

          <div className="relative mx-auto mt-16 max-w-[1240px] px-1 sm:mt-20 sm:px-3">
            <div aria-hidden="true" className="absolute -inset-x-8 top-8 -z-10 h-2/3 rounded-full bg-primary/20 blur-[90px]" />
            <div aria-hidden="true" className="absolute -inset-x-4 top-16 -z-10 h-1/3 rounded-full bg-gold/15 blur-[80px]" />
            <div
              id="mela-dashboard"
              className="scroll-mt-28 overflow-hidden rounded-[1.4rem] border border-gold/30 bg-[#08070b] p-1.5 shadow-[0_24px_100px_rgba(0,0,0,0.55)] sm:rounded-[1.8rem] sm:p-2"
            >
              <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 px-3 sm:px-5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-gold" />
                  <span className="size-2.5 rounded-full bg-primary" />
                  <span className="size-2.5 rounded-full bg-white/70" />
                </div>
                <span className="truncate text-xs font-medium tracking-wide text-white/70">Mela ERP · Business dashboard</span>
                <span className="size-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              </div>
              <iframe
                title="Interactive Mela ERP dashboard preview"
                src="/mela-erp-dashboard.html"
                loading="lazy"
                sandbox="allow-scripts"
                className="block h-[620px] w-full border-0 bg-background md:h-[740px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="site-eyebrow">{copy.providesEyebrow}</p>
          <AccentHeading
            as="h2"
            title={copy.providesTitle}
            className="mt-4 max-w-[850px] text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
          />
          <p className="mt-5 max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">
            {copy.providesDescription}
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {copy.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-base leading-relaxed text-foreground shadow-sm md:p-6"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PricingPreview showFullPageLink={false} />

      <section className="border-t border-border bg-panel/70 py-12 md:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{copy.contactTitle}</h2>
            <p className="mt-3 max-w-[680px] text-lg leading-[1.6] text-muted-foreground">{copy.contactDescription}</p>
          </div>
          <Link
            href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-gold px-7 text-sm font-bold text-black transition-all hover:brightness-110"
          >
            {copy.contactCta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
