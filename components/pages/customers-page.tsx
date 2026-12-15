import Link from 'next/link'
import { ArrowRight, Handshake } from 'lucide-react'
import { CustomersPreview } from '@/components/site/customers-preview'
import { localePath, type Locale } from '@/lib/site-config'

export function CustomersPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <div className="bg-background">
      <CustomersPreview />

      <section id="partners" className="scroll-mt-24 border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="rounded-3xl border border-primary/20 bg-card p-8 shadow-sm md:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-lavender text-primary">
                <Handshake className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {isAm ? 'የአጋርነት ፕሮግራም' : 'Partner & Reseller Program'}
                </p>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  {isAm ? 'መላ ኢአርፒን በመላው ኢትዮጵያ በጋራ እናሰራጭ' : 'Bring Mela ERP to businesses in your city'}
                </h2>
              </div>
            </div>

            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted-foreground md:text-base">
              {isAm
                ? 'ለሱቆች፣ ለፋርማሲዎች እና ለሆቴሎች የአይቲ አገልግሎት የሚሰጡ አማካሪዎችና ሻጮች ከድር ቴክኖሎጂስ ጋር በአጋርነት መስራት ይችላሉ። የሽያጭ ድጋፍ፣ ስልጠና እና የኮሚሽን ስርዓት እንሰጣለን።'
                : 'IT consultants, POS hardware vendors, and regional business advisors across Ethiopia can partner with Dir Technologies PLC to implement Mela ERP with training, technical backup, and recurring partner margins.'}
            </p>

            <div className="mt-6">
              <Link
                href={`${localePath(locale, '/contact')}?intent=partners&service=other`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {isAm ? 'ለአጋርነት ያመልክቱ' : 'Apply as a partner'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
