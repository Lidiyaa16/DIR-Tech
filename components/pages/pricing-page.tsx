import Link from 'next/link'
import { ArrowRight, CreditCard, PlusCircle } from 'lucide-react'
import { PricingPreview } from '@/components/site/pricing-preview'
import { COMPARISON_ROWS, PRICING_ADDONS } from '@/lib/pricing'
import { localePath, type Locale } from '@/lib/site-config'

export function PricingPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <div className="bg-background">
      <PricingPreview showFullPageLink={false} />

      {/* Comparison Table */}
      <section className="border-b border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'የጥቅሎች ዝርዝር ንጽጽር' : 'Plan Comparison'}
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-lavender/75">
                <tr>
                  <th className="p-4 font-display font-bold text-foreground">{isAm ? 'ባህሪ' : 'Capability'}</th>
                  <th className="p-4 font-display font-bold text-foreground">Starter</th>
                  <th className="p-4 font-display font-bold text-primary">Business</th>
                  <th className="p-4 font-display font-bold text-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature.en}>
                    <td className="p-4 font-medium text-foreground">{row.feature[locale]}</td>
                    <td className="p-4 text-muted-foreground">{row.starter[locale]}</td>
                    <td className="p-4 font-semibold text-foreground">{row.business[locale]}</td>
                    <td className="p-4 text-muted-foreground">{row.enterprise[locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons & Local Payment Methods */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-foreground">
              <PlusCircle className="size-6 text-primary" aria-hidden="true" />
              {isAm ? 'ተጨማሪ አማራጮች (Add-ons)' : 'Optional Add-Ons'}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PRICING_ADDONS.map((addon) => (
                <div key={addon.name.en} className="rounded-2xl border border-border bg-card p-5 shadow-xs">
                  <p className="font-display text-base font-bold text-foreground">{addon.name[locale]}</p>
                  <p className="mt-1 text-sm font-semibold text-primary">{addon.price[locale]}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{addon.note[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-primary/20 bg-lavender/65 p-7">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
                <CreditCard className="size-5 text-primary" aria-hidden="true" />
                {isAm ? 'የዋጋ ጥያቄዎን ያቅርቡ' : 'Request a written quote'}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAm
                  ? 'የቅርንጫፎችዎን፣ የተጠቃሚዎችዎን እና የሚፈልጉትን ሞጁሎች ይግለጹ። የተረጋገጡ ዋጋዎች እና የክፍያ ውሎች በጽሑፍ ይቀርባሉ።'
                  : 'Tell us about your locations, users, and required modules. Confirmed pricing and payment terms will be provided in writing.'}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {isAm ? 'የጽሑፍ የዋጋ ጥያቄ ያቅርቡ' : 'Request a written quote'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={localePath(locale, '/terms')}
                  className="text-center text-xs font-semibold text-primary hover:underline"
                >
                  {isAm ? 'የእድሳት፣ የእፎይታ ጊዜ እና የተመላሽ ፖሊሲን ያንብቡ' : 'Read renewal, grace-period & refund policy'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
