import Link from 'next/link'
import { ArrowRight, Building2, Mail, MapPin, Phone, Shield, Users } from 'lucide-react'
import { About } from '@/components/site/about'
import { CONTACT, localePath, type Locale } from '@/lib/site-config'

export function AboutPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  const teams = [
    {
      role: isAm ? 'የምርት ምህንድስና እና POS' : 'Product Engineering & Offline POS',
      desc: isAm
        ? 'የመላ ኢአርፒን ዋና መድረክ፣ የኦፍላይን ማመሳሰልን እና የሪፖርት ሲስተሞችን ይገነባል።'
        : 'Builds and maintains Mela ERP core workflows, offline-sync engines, and automated reporting.',
    },
    {
      role: isAm ? 'ብጁ ሶፍትዌር እና የድር ልማት' : 'Custom Software & Web Engineering',
      desc: isAm
        ? 'ለደንበኞች ልዩ የንግድ መተግበሪያዎችን፣ የክፍያ ውህደቶችን እና ድረ-ገጾችን ይሰራል።'
        : 'Delivers tailored business web apps, payment integrations, and enterprise software projects.',
    },
    {
      role: isAm ? 'የደንበኛ አጀማመር እና የአካባቢ ድጋፍ' : 'Onboarding, Training & Local Support',
      desc: isAm
        ? 'በአዲስ አበባ እና በመላው ኢትዮጵያ የኤክሴል መረጃ ጭነት፣ የሰራተኛ ስልጠና እና የዕለት ድጋፍ ይሰጣል።'
        : 'Handles spreadsheet migration, bilingual staff training, and responsive support from Addis Ababa.',
    },
  ]

  return (
    <div className="bg-background">
      <About />

      <section className="border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Users className="size-4" aria-hidden="true" />
            {isAm ? 'የስራ አካባቢዎች' : 'Areas of Work'}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'የምርት እና የአገልግሎት ትኩረቶች' : 'Product and service capabilities'}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {teams.map((team) => (
              <div key={team.role} className="rounded-3xl border border-border bg-card p-7 shadow-xs">
                <h3 className="font-display text-lg font-bold text-foreground">{team.role}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{team.desc}</p>
              </div>
            ))}
          </div>

          {/* Official PLC / Legal Profile */}
          <div className="mt-10 rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Building2 className="size-4" aria-hidden="true" />
              {isAm ? 'የኩባንያ መረጃ እና ምዝገባ' : 'Company Details & Corporate Identity'}
            </div>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{isAm ? 'የተመዘገበ ስም' : 'Legal entity'}</p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {isAm ? CONTACT.companyNameAm : CONTACT.companyName}
                </p>
              </div>
              {(locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn) && <div>
                <p className="text-xs font-semibold text-muted-foreground">{isAm ? 'አድራሻ' : 'Headquarters'}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  {isAm ? CONTACT.addressAm : CONTACT.addressEn}
                </p>
              </div>}
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{isAm ? 'ይፋዊ መገናኛ' : 'Official contact'}</p>
                {CONTACT.email && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <Mail className="size-4 text-primary" aria-hidden="true" />
                    {CONTACT.email}
                  </p>
                )}
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {CONTACT.phone}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{isAm ? 'ምዝገባ እና TIN' : 'Registration & TIN'}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  {CONTACT.tin || CONTACT.registration
                    ? <>
                        <Shield className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        {CONTACT.registration ? `Reg: ${CONTACT.registration}` : ''} {CONTACT.tin ? `TIN: ${CONTACT.tin}` : ''}
                      </>
                    : isAm
                      ? 'በዚህ ገጽ ላይ አልታተመም'
                      : 'Not published on this page'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-5 text-sm font-semibold">
              <Link href={localePath(locale, '/contact')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
                {isAm ? 'ቡድናችንን ያግኙ' : 'Contact our office'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href={localePath(locale, '/privacy')} className="text-muted-foreground hover:text-foreground hover:underline">
                {isAm ? 'የግላዊነት ፖሊሲ' : 'Privacy Policy'}
              </Link>
              <Link href={localePath(locale, '/terms')} className="text-muted-foreground hover:text-foreground hover:underline">
                {isAm ? 'የአገልግሎት ውል' : 'Terms & SLA'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
