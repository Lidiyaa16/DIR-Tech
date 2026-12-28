'use client'

import { useState } from 'react'
import { LifeBuoy, MessageCircle, Search } from 'lucide-react'
import { HELP_CENTER_ARTICLES } from '@/lib/resources'
import { CONTACT, type Locale } from '@/lib/site-config'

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
        { step: '01', title: 'የስራ ቦታ እና የቅርንጫፍ ማዋቀር', desc: 'ደንበኞች የመላ ኢአርፒ ስራ ቦታቸውን እንዲጀምሩ እንረዳለን።' },
        { step: '02', title: 'ለገንዘብ ተቀባይ፣ ለመጋዘን ሰራተኞች እና ለአስተዳዳሪዎች ስልጠና', desc: 'ለተለያዩ ተጠቃሚዎች እና ሚናዎች የስልጠና መመሪያ እንሰጣለን።' },
        { step: '03', title: 'መጀመር', desc: 'ያሉትን ባህሪያት እና የስራ ሂደቶች እንዴት እንደሚጠቀሙ እንመራለን። የንግድ መረጃዎን ማስገባት እና ማስተዳደር በደንበኛው ኃላፊነት ላይ ይቀራል።' },
        { step: '04', title: 'በስልክ እና በዋትስአፕ ቀጣይ ድጋፍ', desc: 'ከመጀመሪያ በኋላም በስልክ እና በዋትስአፕ ድጋፍ እንሰጣለን።' },
      ]
    : [
        { step: '01', title: 'Workspace & Branch Setup', desc: 'We help customers get started with their Mela ERP workspace.' },
        { step: '02', title: 'User Training', desc: 'Training for cashiers, warehouse staff, managers, and other users.' },
        { step: '03', title: 'Getting Started', desc: 'We guide customers through available features and workflows. Customers remain responsible for entering and managing their own business data.' },
        { step: '04', title: 'Ongoing Support', desc: 'Ongoing support by phone and WhatsApp.' },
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
              placeholder={isAm ? 'ምሳሌ፡ ቅርንጫፍ፣ ኤክሴል፣ ክፍያ...' : 'Search: branch, Excel, billing...'}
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
              {isAm ? 'ምንም ውጤት አልተገኘም። እባክዎ ሌላ ቃል ይሞክሩ።' : 'No matching guides found. Try another keyword.'}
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

          <div className="mt-12">
            <div className="flex flex-col justify-between rounded-3xl border border-primary/20 bg-card p-7">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {isAm ? 'የቴክኒክ ድጋፍ ይፈልጋሉ?' : 'Need direct technical assistance?'}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {isAm
                    ? 'በስልክ ወይም በዋትስአፕ ያግኙን።'
                    : 'Reach us by phone or WhatsApp.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={CONTACT.phoneHref} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">
                  {CONTACT.phone}
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-black hover:bg-gold/90"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
