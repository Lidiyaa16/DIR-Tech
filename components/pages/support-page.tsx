'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Clock, LifeBuoy, MessageCircle, Search, Send } from 'lucide-react'
import { HELP_CENTER_ARTICLES } from '@/lib/resources'
import { CONTACT, localePath, type Locale } from '@/lib/site-config'

export function SupportPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const filtered = HELP_CENTER_ARTICLES.filter(
    (item) =>
      !q ||
      item.question[locale].toLowerCase().includes(q) ||
      item.answer[locale].toLowerCase().includes(q) ||
      item.category[locale].toLowerCase().includes(q),
  )

  const onboardingSteps = isAm
    ? [
        { step: '01', title: 'ምዝገባ እና የጥቅል ማዋቀር', desc: 'የቅርንጫፎች ብዛት፣ የሰራተኛ ሚናዎች እና የቫት/ደረሰኝ መቼቶች ይዘጋጃሉ።' },
        { step: '02', title: 'የኤክሴል መረጃ ጭነት', desc: 'ያለዎትን የምርት ዝርዝር፣ ዋጋ እና መነሻ ክምችት ወደ መላ ኢአርፒ እናስገባለን።' },
        { step: '03', title: 'የሰራተኛ ስልጠና', desc: 'ለገንዘብ ተቀባዮች እና ለስራ አስኪያጆች በአማርኛ ወይም በእንግሊዝኛ ስልጠና እንሰጣለን።' },
        { step: '04', title: 'ቀጥታ አገልግሎት እና ድጋፍ', desc: 'በስልክ፣ በዋትስአፕ እና በቴሌግራም የዕለት ተዕለት ድጋፍ ይቀጥላል።' },
      ]
    : [
        { step: '01', title: 'Workspace & Branch Setup', desc: 'Configure branches, tax rules, receipt headers, and staff role permissions.' },
        { step: '02', title: 'Spreadsheet Data Import', desc: 'Import your existing Excel SKU list, prices, opening stock, and suppliers.' },
        { step: '03', title: 'Team Training', desc: 'Guided training for cashiers, warehouse staff, and managers in English or Amharic.' },
        { step: '04', title: 'Go-Live & Ongoing Support', desc: 'Active support via ticket form, phone, WhatsApp, and Telegram.' },
      ]

  return (
    <div className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <LifeBuoy className="size-3.5" aria-hidden="true" />
            {isAm ? 'የእገዛ ማዕከል እና ድጋፍ' : 'Help Center, Onboarding & Support'}
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {isAm ? 'እንዴት ልንረዳዎ እንችላለን?' : 'How can we help your team today?'}
          </h1>
          <div className="relative mx-auto mt-7 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="help-search" className="sr-only">
              {isAm ? 'የእገዛ መመሪያዎችን ይፈልጉ' : 'Search help articles'}
            </label>
            <input
              id="help-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAm ? 'ምሳሌ፡ ኦፍላይን፣ ቅርንጫፍ፣ ኤክሴል፣ ክፍያ...' : 'Search: offline POS, branch, Excel import, billing...'}
              className="h-12 w-full rounded-full border border-input bg-card pl-11 pr-5 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
            />
          </div>
        </div>
      </section>

      {/* Searchable KB */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            {isAm ? 'ተደጋጋሚ የአጠቃቀም መመሪያዎች' : 'Knowledge Base Guides'}
          </h2>
          {filtered.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
              {isAm ? 'ምንም ውጤት አልተገኘም። እባክዎ ሌላ ቃል ይሞክሩ ወይም የድጋፍ ጥያቄ ይላኩ።' : 'No matching guides found. Try another keyword or submit a support ticket below.'}
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {filtered.map((item) => (
                <article key={item.id} className="rounded-3xl border border-border bg-card p-6 shadow-xs">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {item.category[locale]}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-foreground">{item.question[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer[locale]}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Onboarding & SLA */}
      <section className="border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'ከምዝገባ በኋላ የሚኖረው የአጀማመር ሂደት' : 'What Happens After Sign-Up (Onboarding)'}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingSteps.map((s) => (
              <div key={s.step} className="rounded-3xl border border-border bg-card p-6 shadow-xs">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                  {s.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Clock className="size-4" aria-hidden="true" />
                {isAm ? 'የድጋፍ ጥያቄዎች' : 'Support Requests'}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {isAm
                  ? 'የምላሽ ጊዜ እና የድጋፍ ወሰን በየስምምነቱ ይለያያሉ። የድጋፍ ጥያቄ ያቅርቡ ወይም የተጻፈ የአገልግሎት ውልን ይመልከቱ።'
                  : 'Response times and support scope vary by agreement. Submit a support request or check your written service terms for commitments.'}
              </p>
              {(locale === 'am' ? CONTACT.officeHoursAm : CONTACT.officeHoursEn) && (
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {locale === 'am' ? CONTACT.officeHoursAm : CONTACT.officeHoursEn}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-primary/20 bg-card p-7">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {isAm ? 'የቴክኒክ ድጋፍ ይፈልጋሉ?' : 'Need direct technical assistance?'}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {isAm
                    ? 'የድጋፍ ትኬት ይላኩ ወይም በዋትስአፕ እና ቴሌግራም በቀጥታ ያግኙን።'
                    : 'Open a support ticket on our contact page or message our Addis Ababa support desk.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`${localePath(locale, '/contact')}?intent=support&service=mela`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {isAm ? 'የድጋፍ ጥያቄ ላክ' : 'Submit support ticket'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#146c3a] px-5 text-sm font-semibold text-white hover:bg-[#10582f]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
                {CONTACT.telegramHref && (
                  <a
                    href={CONTACT.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#136696] px-5 text-sm font-semibold text-white hover:bg-[#0f537a]"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    Telegram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
