import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, CheckSquare, Sparkles } from 'lucide-react'
import { PRODUCT_CHANGELOG, RESOURCE_ARTICLES } from '@/lib/resources'
import { localePath, type Locale } from '@/lib/site-config'

const STATUS_LABELS = {
  released: { en: 'Released', am: 'ተለቋል' },
  in_development: { en: 'In development', am: 'በመገንባት ላይ' },
  planned: { en: 'Planned', am: 'የታቀደ' },
} as const

export function ResourcesPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <div className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <BookOpen className="size-3.5" aria-hidden="true" />
            {isAm ? 'መመሪያዎች እና የምርት ዝማኔዎች' : 'Resources, Guides & Changelog'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {isAm ? 'ለኢትዮጵያ ንግዶች የተዘጋጁ ተግባራዊ መመሪያዎች' : 'Practical Guides for Growing Ethiopian Businesses'}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            {isAm
              ? 'ስለ ኦፍላይን POS፣ የቫት እና ኤሌክትሮኒክ ደረሰኝ ዝግጁነት፣ የኢአርፒ ምርጫ እና የሜላ ኢአርፒ የምርት እድገት ያንብቡ።'
              : 'Read operational guides on offline POS, VAT & e-receipt readiness, choosing an ERP, and track what is shipping next in Mela ERP.'}
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {RESOURCE_ARTICLES.map((article) => (
              <article key={article.slug} className="flex flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                      {article.category[locale]}
                    </span>
                    <span className="text-muted-foreground">{article.readTime[locale]}</span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-foreground">{article.title[locale]}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt[locale]}</p>
                </div>
                <Link
                  href={localePath(locale, `/resources/${article.slug}`)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {isAm ? 'ሙሉውን ያንብቡ' : 'Read guide'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {/* Lead Magnet: ERP Buyer's Checklist */}
          <div className="mt-12 rounded-3xl border border-primary/20 bg-lavender/65 p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <CheckSquare className="size-4" aria-hidden="true" />
                  {isAm ? 'ነጻ የኢአርፒ መገምገሚያ ዝርዝር' : 'Free ERP Buyer’s Checklist'}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {isAm
                    ? 'የኢትዮጵያ የPOS እና የክምችት ሲስተም መምረጫ 12 ነጥቦች'
                    : '12-Point Checklist Before Selecting a POS or ERP in Ethiopia'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {isAm
                    ? 'የኦፍላይን ሙከራ፣ የቫት ወጪ፣ የሰራተኛ ፈቃድ እና የአካባቢ ድጋፍ ጥያቄዎችን በአንድ ዝርዝር ይጠይቁ።'
                    : 'Includes offline resilience checks, VAT export verification, multi-branch transfer tests, and total ETB cost questions.'}
                </p>
              </div>
              <Link
                href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {isAm ? 'ዝርዝሩን በኢሜይል/ዋትስአፕ ያግኙ' : 'Request checklist & walkthrough'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Changelog & Roadmap */}
      <section id="changelog" className="scroll-mt-24 border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="size-4" aria-hidden="true" />
            {isAm ? 'የምርት ለውጦች እና እቅድ' : 'Product Changelog & Roadmap'}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'በሜላ ኢአርፒ የተለቀቁ እና በመገንባት ላይ ያሉ' : 'What is live and what is coming next'}
          </h2>

          <ol className="mt-8 space-y-4">
            {PRODUCT_CHANGELOG.map((entry) => (
              <li key={entry.version} className="rounded-3xl border border-border bg-card p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-foreground">{entry.version}</span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-gold-soft px-3 py-0.5 text-xs font-semibold text-gold-text">
                      {STATUS_LABELS[entry.status][locale]}
                    </span>
                  </div>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">{entry.title[locale]}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{entry.summary[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}

export function ResourceDetailPageView({ locale, slug }: { locale: Locale; slug: string }) {
  const isAm = locale === 'am'
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug)
  if (!article) return null

  return (
    <article className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Link
          href={localePath(locale, '/resources')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {isAm ? 'ወደ መመሪያዎች ተመለስ' : 'Back to all resources'}
        </Link>

        <div className="mt-6 flex items-center gap-3 text-xs">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            {article.category[locale]}
          </span>
          <span className="text-muted-foreground">{article.readTime[locale]}</span>
          <span className="text-muted-foreground">{article.publishedAt}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          {article.title[locale]}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.excerpt[locale]}</p>

        <div className="mt-10 space-y-8 border-t border-border pt-8">
          {article.sections.map((section) => (
            <section key={section.heading.en}>
              <h2 className="font-display text-xl font-bold text-foreground">{section.heading[locale]}</h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-foreground/90">{section.body[locale]}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-primary/20 bg-lavender/65 p-7">
          <h2 className="font-display text-lg font-bold text-foreground">
            {isAm ? 'ሜላ ኢአርፒን በተግባር ማየት ይፈልጋሉ?' : 'See how Mela ERP handles this in practice'}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isAm
              ? 'የሙከራ አማራጭ መኖሩን ይጠይቁ ወይም የምርት ማሳያ ይጠይቁ። ዝርዝሮቹ በቀጥታ ይረጋገጣሉ።'
              : 'Ask about trial availability or request a product walkthrough. Details are confirmed directly.'}
          </p>
          <Link
            href={`${localePath(locale, '/contact')}?intent=trial&service=mela`}
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {isAm ? 'የሙከራ መረጃ ይጠይቁ' : 'Ask about a trial'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
