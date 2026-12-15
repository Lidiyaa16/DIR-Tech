import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { localePath, type Locale } from '@/lib/site-config'

export function NotFoundView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-xl px-4 text-center md:px-6">
        <p className="inline-flex rounded-full border border-gold/40 bg-gold-soft px-3.5 py-1 text-xs font-bold text-gold-text">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
          {isAm ? 'ገጹ አልተገኘም' : 'Page not found'}
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          {isAm
            ? 'የጠየቁት ገጽ ተቀይሯል ወይም የለም። ወደ መነሻ ገጽ ወይም ወደ መላ ኢአርፒ ይመለሱ።'
            : 'The page you are looking for may have moved. Explore our home page, Mela ERP, or ETB pricing.'}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={localePath(locale, '/')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {isAm ? 'ወደ መነሻ ተመለስ' : 'Back to Home'}
          </Link>
          <Link
            href={localePath(locale, '/products/mela-erp')}
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground hover:border-primary/40"
          >
            {isAm ? 'መላ ኢአርፒ' : 'Mela ERP'}
          </Link>
          <Link
            href={localePath(locale, '/pricing')}
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground hover:border-primary/40"
          >
            {isAm ? 'ዋጋ' : 'Pricing'}
          </Link>
        </div>
      </div>
    </section>
  )
}
