import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Boxes,
  Code2,
  Factory,
  Globe2,
  Hotel,
  Lightbulb,
  Pill,
  ShieldCheck,
  Store,
} from 'lucide-react'
import { Contact } from '@/components/site/contact'
import { AccentHeading } from '@/components/accent-heading'
import { WebPattern } from '@/components/web-pattern'
import { getFaqJsonLd, getOrganizationJsonLd, getSoftwareJsonLd } from '@/lib/seo'
import { localePath, type Locale } from '@/lib/site-config'

const COPY = {
  en: {
    heroHeadline: 'Technology that connects your business.',
    heroSentence:
      'We build software, develop digital solutions, and provide IT consulting to help businesses operate smarter and grow with confidence.',
    exploreSolutions: 'Explore our solution',
    aboutEyebrow: 'About us · Who we are',
    aboutTitle: 'Building technology around your business.',
    aboutParagraphs: [
      'Dir Technologies PLC is an Ethiopian software engineering and IT consulting company dedicated to helping businesses simplify operations through practical, reliable and scalable digital solutions.',
      'We combine technology and business understanding to create solutions that address real operational needs.',
    ],
    servicesEyebrow: 'Our services — What we do',
    services: [
      {
        title: 'Software Development',
        description: 'Custom software designed around your business needs.',
        Icon: Code2,
      },
      {
        title: 'Web Development',
        description: 'Professional websites and web-based business solutions.',
        Icon: Globe2,
      },
      {
        title: 'IT Consulting',
        description: 'Practical technology guidance for better business decisions.',
        Icon: Lightbulb,
      },
      {
        title: 'Business Solutions',
        description: 'Digital tools that simplify everyday business operations.',
        Icon: Building2,
      },
    ],
    exploreService: 'Explore service',
    productEyebrow: 'Featured product',
    productTitle: 'Mela ERP',
    productDescription:
      'Mela ERP brings sales, inventory, finance, and HR together to reduce manual work, track operations in real time, and support better decision-making.',
    productFeatures: [
      'Sales, inventory, finance, and HR in one system',
      'Less manual work for everyday operations',
      'Real-time operational tracking',
      'Clearer information for business decisions',
    ],
    productLink: 'Explore Mela ERP',
    productSiteLink: 'Visit mela.et',
    whyEyebrow: 'Why choose Dir Technologies?',
    whyTitle: 'Technology built with purpose.',
    whyDescription:
      "We don't just build software. We focus on understanding business challenges and delivering solutions that make everyday work simpler.",
    reasons: [
      ['Business-focused', 'Technology that solves real operational problems.'],
      ['Practical solutions', 'Built around how businesses actually work.'],
      ['Reliable support', 'A team that understands your technology.'],
      ['Growth-oriented', 'Solutions that support your business as it grows.'],
    ],
    industriesEyebrow: 'Industries we serve',
    industriesTitle: 'Different businesses. Connected solutions.',
    industriesDescription:
      'Our solutions are designed to support businesses across different industries.',
    industries: [
      ['Pharmacy', Pill],
      ['Retail', Store],
      ['Wholesale', Boxes],
      ['Hospitality', Hotel],
      ['Manufacturing', Factory],
      ['Professional Services', ShieldCheck],
    ],
  },
  am: {
    heroHeadline: 'ቴክኖሎጂ ንግድዎን ያገናኛል።',
    heroSentence:
      'ንግዶች በብልሃት እንዲሰሩ እና በልበ ሙሉነት እንዲያድጉ ሶፍትዌር እንገነባለን፣ ዲጂታል መፍትሄዎችን እናበለጽጋለን እንዲሁም የአይቲ ማማከር እንሰጣለን።',
    exploreSolutions: 'መፍትሄዎቻችንን ይመልከቱ',
    aboutEyebrow: 'ስለ እኛ · ማን ነን',
    aboutTitle: 'ቴክኖሎጂን በንግድዎ ዙሪያ እንገነባለን።',
    aboutParagraphs: [
      'ድር ቴክኖሎጂስ ኃ.የተ.የግ.ማ ንግዶች ስራቸውን በቀላሉ እንዲያከናውኑ ተግባራዊ፣ አስተማማኝ እና ሊያድጉ የሚችሉ ዲጂታል መፍትሄዎችን የሚያቀርብ የኢትዮጵያ የሶፍትዌር ምህንድስና እና የአይቲ ማማከር ኩባንያ ነው።',
      'እውነተኛ የስራ ፍላጎቶችን የሚመልሱ መፍትሄዎችን ለመፍጠር ቴክኖሎጂን ከንግድ ግንዛቤ ጋር እናጣምራለን።',
    ],
    servicesEyebrow: 'አገልግሎቶቻችን · የምናደርገው',
    services: [
      {
        title: 'የሶፍትዌር ልማት',
        description: 'በንግድዎ ፍላጎት ዙሪያ የተነደፈ ብጁ ሶፍትዌር።',
        Icon: Code2,
      },
      {
        title: 'የድር ልማት',
        description: 'ሙያዊ ድረ-ገጾች እና በድር ላይ የሚሰሩ የንግድ መፍትሄዎች።',
        Icon: Globe2,
      },
      {
        title: 'የአይቲ ማማከር',
        description: 'የተሻሉ የንግድ ውሳኔዎችን የሚያግዝ ተግባራዊ የቴክኖሎጂ መመሪያ።',
        Icon: Lightbulb,
      },
      {
        title: 'የንግድ መፍትሄዎች',
        description: 'ዕለታዊ የንግድ ስራዎችን የሚያቀልሉ ዲጂታል መሳሪያዎች።',
        Icon: Building2,
      },
    ],
    exploreService: 'አገልግሎቱን ይመልከቱ',
    productEyebrow: 'ዋና ምርት',
    productTitle: 'መላ ኢአርፒ',
    productDescription:
      'መላ ኢአርፒ ሽያጭን፣ ክምችትን፣ ፋይናንስን እና የሰው ኃይልን በአንድ ስርዓት ያገናኛል። የእጅ ስራን ይቀንሳል፣ አሠራርን በቅጽበት እንዲከታተሉ ያግዛል እና የውሳኔ አሰጣጥን ያሻሽላል።',
    productFeatures: [
      'ሽያጭ፣ ክምችት፣ ፋይናንስ እና የሰው ኃይል በአንድ ስርዓት',
      'ዕለታዊ የእጅ ስራን ይቀንሳል',
      'የአሠራር ሂደቶችን በቅጽበት ይከታተሉ',
      'ለንግድ ውሳኔዎች ግልጽ መረጃ',
    ],
    productLink: 'መላ ኢአርፒን ይመልከቱ',
    productSiteLink: 'mela.et ይጎብኙ',
    whyEyebrow: 'ለምን ድር ቴክኖሎጂስ?',
    whyTitle: 'በዓላማ የተገነባ ቴክኖሎጂ።',
    whyDescription:
      'ሶፍትዌር ብቻ አንገነባም። የንግድ ችግሮችን በመረዳት ዕለታዊ ስራን ቀላል የሚያደርጉ መፍትሄዎችን ለማቅረብ እንተኩራለን።',
    reasons: [
      ['በንግድ ላይ ያተኮረ', 'እውነተኛ የአሠራር ችግሮችን የሚፈታ ቴክኖሎጂ።'],
      ['ተግባራዊ መፍትሄዎች', 'ንግዶች በትክክል በሚሰሩበት መንገድ የተገነባ።'],
      ['አስተማማኝ ድጋፍ', 'ቴክኖሎጂዎን የሚያውቅ ቡድን።'],
      ['ለእድገት የተዘጋጀ', 'ንግድዎ ሲያድግ የሚደግፉ መፍትሄዎች።'],
    ],
    industriesEyebrow: 'የምናገለግላቸው ዘርፎች',
    industriesTitle: 'የተለያዩ ንግዶች። የተገናኙ መፍትሄዎች።',
    industriesDescription: 'መፍትሄዎቻችን በተለያዩ ዘርፎች ያሉ ንግዶችን ለመደገፍ ተዘጋጅተዋል።',
    industries: [
      ['ፋርማሲ', Pill],
      ['ችርቻሮ', Store],
      ['ጅምላ ንግድ', Boxes],
      ['እንግዳ አቀባበል', Hotel],
      ['ማምረት', Factory],
      ['ሙያዊ አገልግሎቶች', ShieldCheck],
    ],
  },
} as const

export function HomePageView({ locale }: { locale: Locale }) {
  const c = COPY[locale]
  const jsonLd = [getOrganizationJsonLd(locale), getSoftwareJsonLd(locale), getFaqJsonLd(locale)]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative isolate min-h-[calc(88svh-64px)] overflow-hidden bg-background">
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <div className="hero-orbs absolute inset-0" />
          <WebPattern className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-background/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>
        <div className="relative z-10 mx-auto grid min-h-[calc(88svh-64px)] max-w-[1320px] grid-cols-12 items-center px-4 py-14 sm:px-6 lg:py-16">
          <div className="col-span-12 lg:col-span-10">
            <p className="site-eyebrow mb-5">{locale === 'en' ? 'Dir Technologies PLC' : 'ድር ቴክኖሎጂስ ኃ.የተ.የግ.ማ'}</p>
            <AccentHeading
              as="h1"
              title={c.heroHeadline}
              className="max-w-[980px] text-balance font-display text-[clamp(3rem,7vw,6rem)] font-black leading-[1.25] text-foreground"
            />
            <p className="mt-6 max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">
              {c.heroSentence}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#services"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-gold px-7 text-sm font-bold text-black transition-all hover:brightness-110"
              >
                {c.exploreSolutions}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-y border-border py-12 md:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="site-eyebrow">{c.aboutEyebrow}</p>
            <AccentHeading
              as="h2"
              title={c.aboutTitle}
              className="mt-4 text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
            />
          </div>
          <div className="space-y-5 lg:col-span-7 lg:col-start-6 lg:pt-8">
            {c.aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="site-eyebrow">{c.servicesEyebrow}</p>
          <div className="mt-3 grid gap-6 md:grid-cols-12 md:items-end">
            <AccentHeading
              as="h2"
              title={locale === 'en' ? 'Solutions made for real work.' : 'ለእውነተኛ ስራ የተዘጋጁ መፍትሄዎች።'}
              className="text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground md:col-span-8"
            />
            <p className="text-lg leading-[1.6] text-muted-foreground md:col-span-4 md:pb-1">
              {locale === 'en'
                ? 'From the first conversation to ongoing support, we shape each engagement around your needs.'
                : 'ከመጀመሪያው ውይይት እስከ ቀጣይ ድጋፍ፣ እያንዳንዱን ስራ በፍላጎትዎ ዙሪያ እንቀርጻለን።'}
            </p>
          </div>

          <div className="mt-10 border-b border-border">
            {c.services.map(({ title, description, Icon }, index) => (
              <article
                key={title}
                className="group grid gap-4 border-t border-border py-6 transition-colors hover:bg-primary/[0.04] sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:px-4 md:py-8"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="font-display text-sm font-semibold tabular-nums text-primary">
                    0{index + 1}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-full border border-border bg-panel text-primary transition-colors group-hover:border-primary/40">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">{title}</h3>
                  <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                    {description}
                  </p>
                </div>
                <Link
                  href={localePath(locale, '/services')}
                  aria-label={`${c.exploreService}: ${title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary sm:justify-self-end"
                >
                  <span className="sm:sr-only">{c.exploreService}</span>
                  <ArrowUpRight
                    className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-product" className="scroll-mt-20 border-y border-border bg-background py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="rounded-3xl border border-border bg-card/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm md:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="site-eyebrow">{c.productEyebrow}</p>
                <AccentHeading
                  as="h2"
                  title={c.productTitle}
                  accentWords={1}
                  className="mt-3 font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
                />
                <p className="mt-5 text-lg leading-[1.6] text-muted-foreground">{c.productDescription}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={localePath(locale, '/products/mela-erp')}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-gold px-5 text-sm font-semibold text-black transition-all hover:brightness-110"
                  >
                    {c.productLink}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="https://mela.et"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {c.productSiteLink}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ul className="grid content-center gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                {c.productFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background/80 p-4 text-base leading-relaxed text-foreground/90"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="why-dir" className="scroll-mt-20 py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="site-eyebrow">{c.whyEyebrow}</p>
              <AccentHeading
                as="h2"
                title={c.whyTitle}
                className="mt-3 text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
              />
              <p className="mt-4 max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">
                {c.whyDescription}
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.reasons.map(([title, description], index) => (
              <article
                key={title}
                className="group rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 md:p-6"
              >
                <span className="font-display text-sm font-semibold tabular-nums text-primary">0{index + 1}</span>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="scroll-mt-20 border-y border-border bg-background py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <p className="site-eyebrow">{c.industriesEyebrow}</p>
          <AccentHeading
            as="h2"
            title={c.industriesTitle}
            className="mt-3 max-w-[24ch] text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-black leading-[1.15] text-foreground"
          />
          <p className="mt-4 max-w-[680px] text-lg leading-[1.6] text-muted-foreground md:text-xl">
            {c.industriesDescription}
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.industries.map(([industry, Icon]) => (
              <li
                key={industry}
                className="group flex items-center gap-4 rounded-xl border border-border bg-background/70 p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-panel text-primary transition-colors group-hover:border-primary/40">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-semibold text-foreground">{industry}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
