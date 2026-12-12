import Link from 'next/link'
import { Activity, CircleHelp } from 'lucide-react'
import { localePath, type Locale } from '@/lib/site-config'

export function StatusPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  const components = [
    {
      name: isAm ? 'ሜላ ኢአርፒ የድር መተግበሪያ (Web App)' : 'Mela ERP Web Application',
      desc: isAm ? 'ዋና የዳሽቦርድ፣ የሪፖርት እና የአስተዳደር አገልግሎት' : 'Core dashboard, inventory ledger, and reporting engine',
    },
    {
      name: isAm ? 'የኦፍላይን POS ማመሳሰያ ጌትዌይ' : 'Offline POS Sync Gateway',
      desc: isAm ? 'ከቅርንጫፍ POS መሣሪያዎች የሚላኩ ሽያጮችን መቀበያ' : 'Queue ingestion and branch inventory reconciliation',
    },
    {
      name: isAm ? 'የኦንላይን ምርት ካታሎግ' : 'Online Product Catalogue',
      desc: isAm ? 'ለደንበኞች የሚታይ የምርቶች እና ዋጋ ገጽ' : 'Public storefront catalogue availability',
    },
    {
      name: isAm ? 'የአዲስ አበባ የደንበኛ ድጋፍ እና የጥያቄ ፎርም' : 'Customer Support & Lead Intake',
      desc: isAm ? 'የድረ-ገጽ ቅጽ፣ ስልክ፣ ዋትስአፕ እና ቴሌግራም መስመሮች' : 'Website contact API and Addis Ababa support channels',
    },
  ]

  return (
    <div className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-lavender/55 p-6">
          <div className="flex items-center gap-3">
            <CircleHelp className="size-7 text-primary" aria-hidden="true" />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-foreground">
                {isAm ? 'ቀጥታ የአገልግሎት ክትትል አልተዋቀረም' : 'Live service monitoring is not configured'}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {isAm
                  ? 'ይህ ገጽ የቀጥታ ክትትል ወይም የስራ ሁኔታ አያሳይም። የአሁኑን ሁኔታ በድጋፍ ጥያቄ ያረጋግጡ።'
                  : 'This page does not display live monitoring or current uptime. Contact support to confirm current service conditions.'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-foreground">
            <Activity className="size-3.5" aria-hidden="true" />
            {isAm ? 'መረጃ የለም' : 'No live status data'}
          </span>
        </div>

        <ul className="mt-8 space-y-4">
          {components.map((comp) => (
            <li key={comp.name} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
              <div>
                <h2 className="font-display text-base font-bold text-foreground">{comp.name}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{comp.desc}</p>
              </div>
              <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-foreground">
                {isAm ? 'አልተረጋገጠም' : 'Not verified here'}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-lavender/55 p-6 text-sm">
          <p className="text-muted-foreground">
            {isAm
              ? 'የድጋፍ እና የምላሽ ውሎች በተጻፈ ስምምነት ይረጋገጣሉ።'
              : 'Support and response terms are confirmed in the applicable written agreement.'}
          </p>
          <div className="flex gap-4 font-semibold text-primary">
            <Link href={localePath(locale, '/support')} className="hover:underline">
              {isAm ? 'ድጋፍ ያግኙ' : 'Contact support'}
            </Link>
            <Link href={localePath(locale, '/terms')} className="hover:underline">
              {isAm ? 'ውል እና SLA' : 'Terms & SLA'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
