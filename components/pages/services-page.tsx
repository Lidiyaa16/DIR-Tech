import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Code2, Globe, Lightbulb } from 'lucide-react'
import { Process } from '@/components/site/process'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/site-config'

const ICONS = [Lightbulb, Globe, Code2]

export function ServiceDetailPageView({ locale, serviceId }: { locale: Locale; serviceId: string }) {
  const t = getDictionary(locale)
  const isAm = locale === 'am'
  const service = t.services.items.find((item) => item.id === serviceId)
  if (!service) return null

  const index = t.services.items.findIndex((item) => item.id === serviceId)
  const Icon = ICONS[index] ?? Code2

  return (
    <article className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Link
            href={localePath(locale, '/services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {isAm ? 'ወደ አገልግሎቶች ተመለስ' : 'Back to services'}
          </Link>
          <div className="mt-8 max-w-3xl">
            <span className="flex size-13 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">{t.services.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{service.desc}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            {isAm ? 'የአገልግሎት ወሰን' : 'Areas we can discuss'}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm font-medium text-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`${localePath(locale, '/contact')}?intent=sales&service=${encodeURIComponent(serviceId)}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {isAm ? 'የፕሮጀክት ውይይት ይጠይቁ' : 'Discuss a project'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, '/contact')}
              className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:border-primary/40"
            >
              {isAm ? 'ያግኙን' : 'Contact us'}
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}

export function ServicesPageView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const isAm = locale === 'am'

  return (
    <div className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {t.services.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {t.services.title}
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">{t.services.sub}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-3 md:px-6">
          {t.services.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? Code2
            return (
              <article key={item.id} className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-sm">
                <div>
                  <span className="flex size-13 items-center justify-center rounded-2xl bg-lavender text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-foreground">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  <ul className="mt-6 space-y-3 border-t border-border/70 pt-6">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 text-sm font-medium text-foreground">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`${localePath(locale, '/contact')}?intent=sales&service=${encodeURIComponent(item.id)}`}
                  className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {t.services.inquire}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-primary/20 bg-lavender/65 p-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-bold text-foreground">
                {isAm ? 'ሜላ ኢአርፒን ከብጁ ሶፍትዌር ጋር ማገናኘት ይፈልጋሉ?' : 'Extending Mela ERP with custom integrations?'}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAm
                  ? 'የምርት ቡድናችን ሜላ ኢአርፒን ከድርጅትዎ ነባር የሂሳብ ወይም የሽያጭ ሲስተሞች ጋር ሊያገናኝ ይችላል።'
                  : 'Our engineering team builds custom APIs, payment connectors, and company web portals integrated with Mela ERP.'}
              </p>
            </div>
            <Link
              href={localePath(locale, '/products/mela-erp')}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/30 bg-card px-6 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
            >
              {isAm ? 'ሜላ ኢአርፒን ይመልከቱ' : 'Explore Mela ERP'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Process />
    </div>
  )
}
