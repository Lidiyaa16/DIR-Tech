'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Handshake, Hospital, Package, ShoppingBag, Utensils } from 'lucide-react'
import { localePath, type Locale } from '@/lib/site-config'

const SCENARIOS = {
  en: [
    {
      id: 'health',
      name: 'Healthcare and pharmacies',
      icon: Hospital,
      challenges: ['Medicine stock visibility', 'Expiry management', 'Sales recording', 'Inventory control'],
      address:
        'A live product demonstration should confirm whether the current Mela ERP release supports expiry tracking and the required pharmacy inventory workflow.',
      preview: ['Medicine list', 'Expiry review', 'Sales entry'],
    },
    {
      id: 'retail',
      name: 'Retail and supermarkets',
      icon: ShoppingBag,
      challenges: ['Many products', 'Sales tracking', 'Stock monitoring', 'Daily transactions'],
      address:
        'Mela ERP can be evaluated for structured product records, daily sales, and inventory visibility. Confirm the exact feature scope during a demonstration.',
      preview: ['Product catalogue', 'Daily sales', 'Stock levels'],
    },
    {
      id: 'wholesale',
      name: 'Wholesale and distribution',
      icon: Package,
      challenges: ['Large inventories', 'Sales', 'Supplier records', 'Stock movement'],
      address:
        'Review Mela ERP’s purchasing, supplier, sales, and stock-movement workflows against the needs of your distribution operation.',
      preview: ['Supplier records', 'Purchase entry', 'Stock movement'],
    },
    {
      id: 'hotel',
      name: 'Hotels and guest houses',
      icon: Utensils,
      challenges: ['Restaurant sales', 'Inventory', 'Expenses', 'Daily records'],
      address:
        'Confirm in a live demonstration whether restaurant sales and the required inventory and expense workflows are available in your Mela ERP package.',
      preview: ['Restaurant sales', 'Inventory', 'Daily expenses'],
    },
  ],
  am: [
    {
      id: 'health',
      name: 'ጤና እና ፋርማሲዎች',
      icon: Hospital,
      challenges: ['የመድኃኒት ክምችት', 'የጊዜ አገልግሎት ማስተዳደር', 'የሽያጭ መዝገብ', 'የክምችት ቁጥጥር'],
      address: 'የአሁኑ የመላ ኢአርፒ ስሪት የጊዜ አገልግሎት ክትትል እና የፋርማሲ ክምችት ሂደት የሚደግፍ መሆኑን በቀጥታ ማሳያ መረጋገጥ አለበት።',
      preview: ['የመድኃኒት ዝርዝር', 'የጊዜ ግምገማ', 'የሽያጭ መግቢያ'],
    },
    {
      id: 'retail',
      name: 'ችርቻሮ እና ሱፐርማርኬቶች',
      icon: ShoppingBag,
      challenges: ['ብዙ ምርቶች', 'የሽያጭ ክትትል', 'የክምችት ክትትል', 'የዕለት ግብይቶች'],
      address: 'መላ ኢአርፒን ለተደራጁ የምርት መዝገቦች፣ የዕለት ሽያጭ እና የክምችት እይታ መገምገም ይቻላል። ትክክለኛውን የባህሪ ወሰን በማሳያ ያረጋግጡ።',
      preview: ['የምርት ካታሎግ', 'የዕለት ሽያጭ', 'የክምችት ብዛት'],
    },
    {
      id: 'wholesale',
      name: 'ጅምላ እና ስርጭት',
      icon: Package,
      challenges: ['ትልቅ ክምችት', 'ሽያጭ', 'የአቅራቢ መዝገቦች', 'የክምችት እንቅስቃሴ'],
      address: 'የመላ ኢአርፒ የግዢ፣ የአቅራቢ፣ የሽያጭ እና የክምችት እንቅስቃሴ ሂደቶችን ከስርጭት አሠራርዎ ጋር ያነጻጽሩ።',
      preview: ['የአቅራቢ መዝገቦች', 'የግዢ መግቢያ', 'የክምችት እንቅስቃሴ'],
    },
    {
      id: 'hotel',
      name: 'ሆቴሎች እና የእንግዶች ቤቶች',
      icon: Utensils,
      challenges: ['የምግብ ቤት ሽያጭ', 'ክምችት', 'ወጪዎች', 'የዕለት መዝገቦች'],
      address: 'የምግብ ቤት ሽያጭ እና የሚፈለጉ የክምችት እና የወጪ ሂደቶች በየጥቅልዎ መኖራቸውን በቀጥታ ማሳያ ያረጋግጡ።',
      preview: ['የምግብ ቤት ሽያጭ', 'ክምችት', 'የዕለት ወጪዎች'],
    },
  ],
} as const

export function CustomersPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'
  const scenarios = SCENARIOS[locale]
  const [activeId, setActiveId] = useState<string>(scenarios[0].id)
  const active = scenarios.find((item) => item.id === activeId) ?? scenarios[0]
  const Icon = active.icon

  return (
    <div className="bg-background">
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {isAm ? 'የዘርፍ ስራ ሂደቶች' : 'Industry workflow examples'}
          </p>
          <h1 className="mt-3 max-w-[18ch] font-display text-4xl font-extrabold text-foreground md:text-5xl">
            {isAm ? 'ለተለያዩ የንግድ ዘርፎች ተግባራዊ ሁኔታዎች' : 'Practical scenarios for different business industries'}
          </h1>
          <p className="mt-4 max-w-[65ch] text-muted-foreground">
            {isAm
              ? 'እነዚህ ምሳሌያዊ ሁኔታዎች ናቸው፤ የደንበኛ ውጤት ወይም የተረጋገጠ ባህሪ ማረጋገጫ አይደሉም። የተወሰኑ ባህሪያትን በቀጥታ ማሳያ ያረጋግጡ።'
              : 'These are illustrative scenarios, not customer results or proof of a feature. Confirm exact capabilities in a live product demonstration.'}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={isAm ? 'የዘርፍ ምሳሌዎች' : 'Industry scenarios'}>
            {scenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active.id}
                onClick={() => setActiveId(item.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold ${item.id === active.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground'}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[.8fr_1.2fr]" role="tabpanel" aria-live="polite">
            <div>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-lavender text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-foreground">{active.name}</h2>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-primary">{isAm ? 'የተለመዱ ችግሮች' : 'Common challenges'}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {active.challenges.map((challenge) => (
                  <li key={challenge} className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground">{challenge}</li>
                ))}
              </ul>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary">{isAm ? 'መላ ኢአርፒ እንዴት ሊረዳ ይችላል' : 'How Mela ERP addresses it'}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{active.address}</p>
            </div>

            <div className="rounded-[2rem] border border-primary/15 bg-lavender/55 p-5">
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-display text-sm font-bold text-foreground">Mela ERP</span>
                  <span className="rounded-full bg-lavender px-3 py-1 text-xs text-primary">{isAm ? 'ምሳሌያዊ እይታ' : 'Illustrative UI preview'}</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {active.preview.map((label, i) => (
                    <div key={label} className="rounded-xl border border-border p-4">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                      <p className="mt-4 text-sm font-semibold text-foreground">{label}</p>
                      <div className="mt-3 h-2 rounded-full bg-lavender"><div className="h-full rounded-full bg-primary/60" style={{ width: `${48 + i * 18}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="scroll-mt-24 border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="rounded-3xl border border-primary/20 bg-card p-8 shadow-sm md:p-10">
            <div className="flex items-center gap-3">
              <Handshake className="size-6 text-primary" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-foreground">{isAm ? 'የአጋርነት ፕሮግራም' : 'Partner & Reseller Program'}</h2>
            </div>
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
              {isAm
                ? 'የአይቲ አገልግሎት ሰጪዎች፣ የPOS መሣሪያ አቅራቢዎች እና የአካባቢ የንግድ አማካሪዎች ለመላ ኢአርፒ አጋርነት መስራት ይችላሉ። የተስማሙትን የአጋርነት እና የድጋፍ ወሰን ያረጋግጡ።'
                : 'IT consultants, POS hardware vendors, and regional business advisors can discuss a partnership with Dir Technologies PLC. Confirm the agreed partner and support scope.'}
            </p>
            <Link href={`${localePath(locale, '/contact')}?intent=partners&service=other`} className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">
              {isAm ? 'ለአጋርነት ያመልክቱ' : 'Apply as a partner'}<ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
