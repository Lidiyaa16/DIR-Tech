import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CreditCard, KeyRound, LogIn, RefreshCw } from 'lucide-react'
import { CONTACT, localePath, type Locale } from '@/lib/site-config'

export function PortalPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'
  const externalPortal = CONTACT.portalHref

  return (
    <div className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-sm md:p-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <LogIn className="size-3.5" aria-hidden="true" />
            {isAm ? 'የደንበኞች ፖርታል' : 'Mela ERP Customer Portal'}
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground md:text-4xl">
            {isAm ? 'የደንበኛ መግቢያ' : 'Subscriber Access'}
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
            {isAm
              ? 'ወደ ቀጥታ የደንበኛ ፖርታል ማገናኛ ካለ በአዝራሩ ይግቡ። ማገናኛው ካልተዋቀረ ለመግቢያ እገዛ ያግኙን።'
              : 'Use the button to open the live subscriber portal when its URL is configured. If no portal link is available, contact the team for access assistance.'}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {externalPortal ? (
              <a
                href={externalPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90"
              >
                {isAm ? 'ወደ መላ ኢአርፒ ይግቡ' : 'Launch Mela ERP App'}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={`${localePath(locale, '/contact')}?intent=support&service=mela`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90"
              >
                {isAm ? 'የመግቢያ እገዛ ይጠይቁ' : 'Request portal access'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href={`${localePath(locale, '/contact')}?intent=support&service=mela`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-lavender/60 px-6 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary"
            >
              {isAm ? 'የመለያ እገዛ ይጠይቁ' : 'Request account help'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 border-t border-border pt-8 md:grid-cols-3">
            <div className="rounded-2xl border border-border/80 bg-lavender/45 p-5">
              <KeyRound className="size-5 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-base font-bold text-foreground">
                {isAm ? 'የይለፍ ቃል እገዛ' : 'Password & Access Help'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {isAm
                  ? 'የመለያ መግቢያ ችግር ካለዎት የድጋፍ ጥያቄ ይላኩ።'
                  : 'If you have an account-access issue, submit a support request.'}
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-lavender/45 p-5">
              <CreditCard className="size-5 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-base font-bold text-foreground">
                {isAm ? 'ክፍያ እና እድሳት' : 'Renewals & Invoices'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {isAm
                  ? 'የክፍያ እና የእድሳት ውሎችን በቀጥታ ያረጋግጡ።'
                  : 'Contact the team to confirm the applicable payment and renewal terms.'}
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-lavender/45 p-5">
              <RefreshCw className="size-5 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-base font-bold text-foreground">
                {isAm ? 'ጥቅል ማሳደግ' : 'Plan Upgrades'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {isAm
                  ? 'የጥቅል ለውጦችን እና የሚቻሉ አማራጮችን በቀጥታ ያረጋግጡ።'
                  : 'Contact the team to confirm available plan changes and options.'}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-primary">
            <Link href={localePath(locale, '/pricing')} className="hover:underline">
              {isAm ? 'የዋጋ ጥያቄ እና የጥቅል መረጃ' : 'Plan information & quote requests'}
            </Link>
            <Link href={localePath(locale, '/terms')} className="hover:underline">
              {isAm ? 'የእፎይታ ጊዜ እና የእገዳ ፖሊሲ' : 'Grace period & suspension policy'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
