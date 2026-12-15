'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  Database,
  Lock,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  WifiOff,
} from 'lucide-react'
import { getSoftwareJsonLd } from '@/lib/seo'
import { CONTACT, localePath, type Locale } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const TOUR_TABS = {
  en: [
    {
      id: 'pos',
      label: 'Offline POS',
      title: 'Fast Checkout — Works Even Without Internet',
      desc: 'Scan barcodes, apply discounts or VAT rules, print customer receipts, and queue transactions locally whenever connectivity drops.',
      highlights: ['Local SKU price & tax cache', 'Cash, Telebirr & bank receipt split', 'Automatic sync when online'],
    },
    {
      id: 'inventory',
      label: 'Inventory & Expiry',
      title: 'Live Stock Levels & Low-Stock Alerts',
      desc: 'Monitor quantities across shelves and warehouses with automatic reorder thresholds, batch tracking, and expiry notifications.',
      highlights: ['Low-stock threshold alerts', 'Supplier purchase orders', 'Stock valuation & shrinkage audit'],
    },
    {
      id: 'branches',
      label: 'Multi-Branch',
      title: 'Control All Locations From One Dashboard',
      desc: 'Approve inter-branch stock transfers, compare branch sales side by side, and restrict staff permissions per location.',
      highlights: ['Inter-branch transfer approvals', 'Role-based cashier permissions', 'Centralized pricing updates'],
    },
    {
      id: 'catalogue',
      label: 'Online Catalogue',
      title: 'Turn Inventory Into a Shareable Online Storefront',
      desc: 'Publish available stock to customers with up-to-date prices and availability—perfect for sharing on WhatsApp and Telegram.',
      highlights: ['Live stock availability sync', 'Shareable product links', 'Direct inquiry or order capture'],
    },
  ],
  am: [
    {
      id: 'pos',
      label: 'ኦፍላይን POS',
      title: 'ያለ ኢንተርኔትም የሚሰራ ፈጣን የሽያጭ መመዝገቢያ',
      desc: 'ባርኮድ ያንብቡ፣ ቫት ያስሉ፣ ደረሰኝ ያትሙ እና ኢንተርኔት ሲቋረጥ ሽያጮችን በመሣሪያው ላይ ይመዝግቡ።',
      highlights: ['የምርት ዋጋ እና ታክስ መረጃ በመሣሪያው ላይ', 'ጥሬ ገንዘብ፣ ቴሌብር እና የባንክ ክፍያ መመዝገቢያ', 'ግንኙነት ሲመለስ ራስ-ሰር ማመሳሰል'],
    },
    {
      id: 'inventory',
      label: 'ክምችት እና ጊዜ',
      title: 'የቀጥታ ክምችት እና የዝቅተኛ ዕቃ ማሳወቂያ',
      desc: 'በመደርደሪያ እና በመጋዘን ያለውን ክምችት ከአገልግሎት ጊዜ እና ከመሙያ ማሳወቂያዎች ጋር ይቆጣጠሩ።',
      highlights: ['የዝቅተኛ ክምችት ማሳወቂያ', 'የአቅራቢ ግዢ ትዕዛዞች', 'የክምችት ዋጋ እና የብክነት ቁጥጥር'],
    },
    {
      id: 'branches',
      label: 'ብዙ ቅርንጫፎች',
      title: 'ሁሉንም ቅርንጫፎች ከአንድ ዳሽቦርድ ያስተዳድሩ',
      desc: 'በቅርንጫፎች መካከል የዕቃ ዝውውርን ያጽድቁ፣ የሽያጭ አፈጻጸምን ያነጻጽሩ እና የሰራተኛ ፈቃዶችን ይወስኑ።',
      highlights: ['የቅርንጫፍ ዕቃ ዝውውር ቁጥጥር', 'በሚና የተገደበ የገንዘብ ተቀባይ ፈቃድ', 'ማዕከላዊ የዋጋ ማስተካከያ'],
    },
    {
      id: 'catalogue',
      label: 'ኦንላይን ካታሎግ',
      title: 'ክምችትዎን ወደ ኦንላይን የምርት ካታሎግ ይቀይሩ',
      desc: 'ያሉ ምርቶችን እና ዋጋዎችን ለደንበኞች በዋትስአፕ እና በቴሌግራም ለማጋራት የሚያስችል ካታሎግ።',
      highlights: ['ከክምችት ጋር የተገናኘ እይታ', 'በቀላሉ የሚጋሩ የምርት ማገናኛዎች', 'የደንበኛ ትዕዛዝ ወይም ጥያቄ መቀበያ'],
    },
  ],
}

const INTEGRATIONS = {
  en: [
    { name: 'Telebirr, Chapa & ArifPay', status: 'Confirm availability', desc: 'Gateway integrations are not confirmed as live here. Ask for current availability and a demonstration.' },
    { name: 'VAT & E-Receipt Export', status: 'Confirm scope', desc: 'Validate supported formats and current Ethiopian requirements before relying on an export.' },
    { name: 'SMS & Low-Stock Alerts', status: 'Confirm scope', desc: 'Ask which notifications are currently available and what configuration they require.' },
    { name: 'Accounting & Custom APIs', status: 'Discuss requirements', desc: 'Integration scope and availability depend on the written project agreement.' },
  ],
  am: [
    { name: 'ቴሌብር፣ ቻፓ እና አሪፍፔይ', status: 'መኖሩን ያረጋግጡ', desc: 'የክፍያ ውህደቶች በቀጥታ መስራታቸው እዚህ አልተረጋገጠም። የአሁኑን መኖር እና ማሳያ ይጠይቁ።' },
    { name: 'የVAT እና ኢ-ደረሰኝ ወጪ', status: 'ወሰኑን ያረጋግጡ', desc: 'በወጪ መረጃ ላይ ከመመርኮዝዎ በፊት የሚደገፉ ቅርጸቶችን እና የአሁኑን መስፈርቶች ያረጋግጡ።' },
    { name: 'የSMS እና የክምችት ማሳወቂያዎች', status: 'ወሰኑን ያረጋግጡ', desc: 'አሁን ምን ማሳወቂያዎች እንዳሉ እና ምን ውቅር እንደሚፈልጉ ይጠይቁ።' },
    { name: 'የሂሳብ ሲስተም እና ብጁ API', status: 'ፍላጎቶችን ይወያዩ', desc: 'የውህደት ወሰን እና መኖር በጽሑፍ ስምምነት ይወሰናሉ።' },
  ],
}

const VS_SPREADSHEETS = {
  en: [
    { topic: 'When internet drops', sheet: 'Cloud sheets may be unavailable; paper notes can be difficult to reconcile', mela: 'Ask for an offline workflow demonstration on your devices' },
    { topic: 'Multi-branch stock', sheet: 'Stock may be tracked across separate records', mela: 'Discuss available branch and stock-transfer workflows' },
    { topic: 'Daily reports', sheet: 'Reconciliation may require manual effort', mela: 'Review available sales and inventory reports in a demo' },
    { topic: 'Staff accountability', sheet: 'Shared records may make changes difficult to trace', mela: 'Confirm available user permissions and activity records' },
  ],
  am: [
    { topic: 'ኢንተርኔት ሲቋረጥ', sheet: 'የኦንላይን ፋይሎች ሊዘገዩ ይችላሉ፤ ወረቀት መዝገብ ለማስታረቅ አስቸጋሪ ሊሆን ይችላል', mela: 'በመሣሪያዎ ላይ የኦፍላይን ስራ ሂደትን እንዲያሳዩ ይጠይቁ' },
    { topic: 'የብዙ ቅርንጫፍ ክምችት', sheet: 'ክምችት በተለያዩ መዝገቦች ሊከታተል ይችላል', mela: 'ስለ የቅርንጫፍ እና የክምችት ዝውውር ሂደቶች ይወያዩ' },
    { topic: 'የዕለት ሪፖርቶች', sheet: 'ሂሳብ ማስታረቅ በእጅ ስራ ሊፈልግ ይችላል', mela: 'በማሳያ ውስጥ ያሉ የሽያጭ እና የክምችት ሪፖርቶችን ይመርምሩ' },
    { topic: 'የሰራተኛ ቁጥጥር', sheet: 'የጋራ መዝገቦች ለውጦችን ለመከታተል አስቸጋሪ ሊያደርጉ ይችላሉ', mela: 'ያሉ የተጠቃሚ ፈቃዶችን እና የእንቅስቃሴ መዝገቦችን ያረጋግጡ' },
  ],
}

export function MelaErpPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'
  const tabs = TOUR_TABS[locale]
  const [activeId, setActiveId] = useState(tabs[0].id)
  const activeTab = tabs.find((item) => item.id === activeId) ?? tabs[0]
  const softwareJsonLd = getSoftwareJsonLd(locale)

  return (
    <div className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />

      {/* Product Hero */}
      <section className="border-b border-border/60 bg-lavender/45 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-3.5 py-1 text-xs font-semibold text-gold-text">
              {isAm ? 'የድር ቴክኖሎጂስ ዋና ምርት · mela.et' : 'Flagship Product by Dir Technologies PLC · mela.et'}
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {isAm ? 'መላ ኢአርፒ — የንግድ ሶፍትዌር ለኢትዮጵያ ድርጅቶች' : 'Mela ERP — Business Software for Ethiopian Organizations'}
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {isAm
                ? 'መላ ኢአርፒ በድር ቴክኖሎጂስ የተገነባ የንግድ ሶፍትዌር ነው። የአሁኑን ሞጁሎች፣ የሚደገፉ ሂደቶች እና የትግበራ ወሰን ከቡድኑ ጋር ይወያዩ።'
                : 'Mela ERP is business software developed by Dir Technologies PLC. Ask the team about current modules, supported workflows, and implementation scope.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`${localePath(locale, '/contact')}?intent=trial&service=mela`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90"
              >
                {isAm ? 'ማሳያ ወይም የሙከራ መረጃ ይጠይቁ' : 'Request a demo or trial details'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, '/pricing')}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary"
              >
                {isAm ? 'የዋጋ ጥያቄ ያቅርቡ' : 'Request a quote'}
              </Link>
              <a
                href={CONTACT.productWebsiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1.5 px-4 text-sm font-semibold text-primary hover:underline"
              >
                {isAm ? 'mela.et ይጎብኙ' : 'Visit mela.et'}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Walkthrough */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                {isAm ? 'የመላ ኢአርፒ ዋና ክፍሎች (በተግባር እይታ)' : 'Interactive Mela ERP Module Tour'}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAm
                  ? 'እያንዳንዱን ክፍል በመጫን እንዴት እንደሚሰራ ይመልከቱ። ለቀጥታ የሲስተም ማሳያ ቀጠሮ ይያዙ።'
                  : 'Select a module below to explore key workflows. Book a live demo to walk through your exact setup.'}
              </p>
            </div>
            <span className="rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-text">
              {isAm ? 'ምሳሌያዊ የስራ ሂደት፤ የቀጥታ ምርት ማሳያ ይጠይቁ' : 'Illustrative workflow; request a live product demo'}
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4" role="group" aria-label="Mela ERP modules">
              {tabs.map((tab) => {
                const selected = tab.id === activeTab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-all',
                      selected
                        ? 'border-primary bg-primary text-primary-foreground shadow-md'
                        : 'border-border bg-card text-foreground hover:border-primary/40',
                    )}
                  >
                    <p className="font-display text-base font-bold">{tab.label}</p>
                    <p className={cn('mt-1 text-xs', selected ? 'text-primary-foreground/90' : 'text-muted-foreground')}>
                      {tab.title}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 shadow-lg lg:col-span-8 md:p-9" aria-live="polite">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-display text-lg font-bold text-foreground">{activeTab.title}</span>
                <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-text">
                    {isAm ? 'ምሳሌያዊ የስራ ሂደት' : 'Illustrative workflow'}
                </span>
              </div>
              <p className="mt-5 max-w-[65ch] leading-relaxed text-muted-foreground">{activeTab.desc}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {activeTab.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 rounded-2xl border border-border/80 bg-lavender/50 p-4 text-sm font-medium text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-lavender/65 p-5">
                <p className="text-sm font-medium text-foreground">
                  {isAm ? 'እውነተኛውን የመላ ኢአርፒ ሲስተም በቀጥታ ማሳያ ማየት ይፈልጋሉ?' : 'Want to test Mela ERP with your own product list?'}
                </p>
                <Link
                  href={`${localePath(locale, '/contact')}?intent=sales&service=mela`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {isAm ? 'ቀጥታ ማሳያ ይጠይቁ' : 'Book live walkthrough'}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="border-y border-border/60 bg-lavender/55 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'የሀገር ውስጥ ክፍያ እና የሲስተም ውህደቶች' : 'Ethiopian Payments, Tax Exports & Integrations'}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INTEGRATIONS[locale].map((item) => (
              <div key={item.name} className="rounded-3xl border border-border bg-card p-6 shadow-xs">
                <span className="inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-text">
                  {item.status}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison vs Spreadsheets */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'መላ ኢአርፒ ከኤክሴል እና ከወረቀት ጋር ሲነጻጸር' : 'Mela ERP vs. Spreadsheets & Paper Notebooks'}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isAm
              ? 'ይህ ምሳሌያዊ ንጽጽር ነው፣ የደንበኛ ውጤት ወይም የምርት ዋስትና አይደለም። በማሳያ ውስጥ ባህሪያትን ያረጋግጡ።'
              : 'Illustrative comparison only, not a customer result or product guarantee. Confirm features in a demonstration.'}
          </p>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-border bg-lavender/70">
                <tr>
                  <th className="p-4 font-display font-bold text-foreground">{isAm ? 'የስራ ሂደት' : 'Operational area'}</th>
                  <th className="p-4 font-display font-bold text-muted-foreground">{isAm ? 'ኤክሴል / ወረቀት' : 'Spreadsheets & paper'}</th>
                  <th className="p-4 font-display font-bold text-primary">Mela ERP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {VS_SPREADSHEETS[locale].map((row) => (
                  <tr key={row.topic}>
                    <td className="p-4 font-semibold text-foreground">{row.topic}</td>
                    <td className="p-4 text-muted-foreground">{row.sheet}</td>
                    <td className="p-4 font-medium text-foreground">{row.mela}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Security & Data Reliability */}
      <section className="border-t border-border/60 bg-lavender/55 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {isAm ? 'የመረጃ ደህንነት እና ውቅር ጥያቄዎች' : 'Security, Data & Deployment Questions'}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              { icon: Lock, title: isAm ? 'የተጠቃሚ ፈቃዶች' : 'User access controls', desc: isAm ? 'የሚገኙ የተጠቃሚ ሚናዎችን እና ፈቃዶችን በማሳያ ውስጥ ያረጋግጡ።' : 'Ask for a demonstration of the available user roles and permissions.' },
              { icon: Database, title: isAm ? 'ማከማቻ እና ምትኬ' : 'Hosting & backups', desc: isAm ? 'የማከማቻ ቦታ፣ የምትኬ ድግግሞሽ እና የመመለሻ ሂደት በቅድሚያ ይጠይቁ።' : 'Ask about hosting location, backup frequency, and restore procedures before subscribing.' },
              { icon: WifiOff, title: isAm ? 'የኦፍላይን አሰራር' : 'Offline behavior', desc: isAm ? 'የኦፍላይን አሰራር በውቅር እና በመሣሪያ ላይ ሊለያይ ይችላል። በራስዎ መሣሪያ ላይ እንዲያሳዩ ይጠይቁ።' : 'Offline behavior can vary by configuration and device. Request a demonstration on your own hardware.' },
              { icon: ShieldCheck, title: isAm ? 'የታክስ እና ደረሰኝ ማረጋገጫ' : 'Tax & receipt validation', desc: isAm ? 'የታክስ እና የደረሰኝ ውጤቶችን ከሂሳብ ባለሙያ ጋር ያረጋግጡ።' : 'Validate tax and receipt workflows with a qualified local accounting professional.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-3xl border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-lavender text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href={localePath(locale, '/status')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <RefreshCw className="size-4" aria-hidden="true" />
              {isAm ? 'የአገልግሎት ሁኔታን ይመልከቱ' : 'View service status information'}
            </Link>
            <Link href={localePath(locale, '/support')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <ShoppingBag className="size-4" aria-hidden="true" />
              {isAm ? 'የአጀማመር እና ስልጠና መመሪያ' : 'View Onboarding & Help Center'}
            </Link>
            <Link href={localePath(locale, '/pricing')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <BarChart3 className="size-4" aria-hidden="true" />
              {isAm ? 'ጥቅሎችን ያነጻጽሩ' : 'Compare Starter, Business & Enterprise'}
            </Link>
            <Link href={localePath(locale, '/portal')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <Smartphone className="size-4" aria-hidden="true" />
              {isAm ? 'የደንበኞች መግቢያ (Portal)' : 'Subscriber Portal'}
            </Link>
            <Link href={localePath(locale, '/customers')} className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <Building2 className="size-4" aria-hidden="true" />
              {isAm ? 'የዘርፍ አጠቃቀሞች' : 'Industry workflows'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
