import Link from 'next/link'
import { ArrowLeft, ArrowRight, Factory, GraduationCap, Hotel, Pill, Rocket, Store } from 'lucide-react'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/site-config'

const ICONS = {
  retail: Store,
  hotels: Hotel,
  manufacturing: Factory,
  pharmacy: Pill,
  education: GraduationCap,
  startups: Rocket,
} as const

export function IndustryDetailPageView({ locale, industryId }: { locale: Locale; industryId: string }) {
  const t = getDictionary(locale)
  const isAm = locale === 'am'
  const industry = t.industries.items.find((item) => item.id === industryId)
  if (!industry) return null

  const Icon = ICONS[industryId as keyof typeof ICONS] ?? Store

  return (
    <article className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Link
            href={localePath(locale, '/industries')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {isAm ? 'ወደ ዘርፎች ተመለስ' : 'Back to industries'}
          </Link>
          <div className="mt-8 max-w-3xl">
            <span className="flex size-13 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">{t.industries.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {industry.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{industry.summary}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2 md:px-6">
          <div className="rounded-3xl border border-border bg-card p-7">
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? 'የሚያስፈልጉዎትን የስራ ሂደቶች ይወያዩ' : 'Discuss your workflow requirements'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {isAm
                ? 'የንግድዎን ፍላጎቶች ይግለጹ። የምርት ባህሪያት፣ የውህደት አማራጮች እና የዋጋ ወሰን በቀጥታ ይረጋገጣሉ።'
                : 'Tell us about your operation. Product capabilities, integrations, and commercial scope will be confirmed directly for your requirements.'}
            </p>
            <Link
              href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {isAm ? 'የዘርፍ ማሳያ ይጠይቁ' : 'Request an industry demo'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-3xl border border-primary/20 bg-lavender/55 p-7">
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? 'የስራ ምሳሌዎች' : 'Illustrative workflow profiles'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {isAm
                ? 'በደንበኛ ፈቃድ የታተሙ የደንበኛ ጥናቶች ገና አልተጨመሩም። የአጠቃቀም ምሳሌዎችን እና የተረጋገጡ ውጤቶችን በቀጥታ ይጠይቁ።'
                : 'No client-approved case studies are published here yet. Ask the team for relevant workflow examples and verified outcomes.'}
            </p>
            <Link
              href={localePath(locale, '/customers')}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              {isAm ? 'ምሳሌያዊ የስራ ፍሰቶችን ይመልከቱ' : 'View illustrative workflow profiles'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}

export function IndustriesPageView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const isAm = locale === 'am'

  return (
    <div className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {t.industries.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {t.industries.title}
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {t.industries.sub}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 lg:grid-cols-3 md:px-6">
          {t.industries.items.map((ind) => {
            const Icon = ICONS[ind.id as keyof typeof ICONS] ?? Store
            return (
              <article
                key={ind.id}
                id={ind.id}
                className="scroll-mt-24 flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-sm"
              >
                <div>
                  <span className="flex size-13 items-center justify-center rounded-2xl bg-lavender text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-display text-xl font-bold text-foreground">{ind.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{ind.summary}</p>
                </div>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href={localePath(locale, `/industries/${ind.id}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    {isAm ? 'የዘርፍ ዝርዝሮች' : 'Industry details'}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary hover:underline"
                  >
                    {isAm ? 'ማሳያ ይጠይቁ' : 'Request a demo'}
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
