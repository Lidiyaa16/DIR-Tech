import type { Locale } from './site-config'

export type ResourceArticle = {
  slug: string
  category: Record<Locale, string>
  readTime: Record<Locale, string>
  publishedAt: string
  title: Record<Locale, string>
  excerpt: Record<Locale, string>
  sections: {
    heading: Record<Locale, string>
    body: Record<Locale, string>
  }[]
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'offline-pos-ethiopian-retail',
    category: { en: 'Operations Guide', am: 'የአሰራር መመሪያ' },
    readTime: { en: '4 min read', am: '4 ደቂቃ ንባብ' },
    publishedAt: '2026-11-15',
    title: {
      en: 'How Offline-Capable POS Protects Retail Sales During Internet Drops',
      am: 'ኢንተርኔት ሲቋረጥ ያለ ችግር የሚሰራ POS ሽያጭን እንዴት ይጠብቃል?',
    },
    excerpt: {
      en: 'Why cloud-only checkout stalls during local connectivity dips, and how local-first POS queueing keeps cashiers moving.',
      am: 'ሙሉ በሙሉ በኢንተርኔት ላይ ብቻ የተመሰረተ POS ችግር እና የኦፍላይን POS አሰራር ንግድዎን እንዴት እንደሚያስቀጥል።',
    },
    sections: [
      {
        heading: {
          en: 'The hidden cost of checkout downtime',
          am: 'የሽያጭ መቋረጥ የሚያስከትለው ድብቅ ኪሳራ',
        },
        body: {
          en: 'When mobile data or fiber drops during peak evening hours, cashiers using browser-only tools often fall back to handwritten notebooks. Those paper bills are frequently mispriced, forgotten during end-of-day entry, or never deducted from branch stock.',
          am: 'በሥራ ሰዓት ኢንተርኔት ሲቋረጥ ገንዘብ ተቀባዮች ወደ ወረቀት መመለስ ይገደዳሉ። በወረቀት የተመዘገቡ ሽያጮች በቀን መጨረሻ ላይ ሊረሱ ወይም ከክምችት ሳይቀነሱ ሊቀሩ ይችላሉ።',
        },
      },
      {
        heading: {
          en: 'Local-first storage with automatic conflict-safe sync',
          am: 'በመሣሪያ ላይ መመዝገብ እና ራስ-ሰር ማመሳሰል',
        },
        body: {
          en: 'An offline-resilient POS stores verified SKU prices, tax rates, and receipt sequences locally. Cashiers continue scanning and printing receipts normally, and once connectivity returns, queued invoices and inventory deductions sync automatically to headquarters.',
          am: 'ኦፍላይን POS የምርት ዋጋዎችን እና የደረሰኝ ቅደም ተከተልን በመሣሪያው ላይ ያስቀምጣል። ገንዘብ ተቀባዮች ስራቸውን ሳያቋርጡ ይቀጥላሉ፤ ኢንተርኔት ሲመለስም መረጃው ወደ ዋናው ሲስተም በራስ-ሰር ይላካል።',
        },
      },
    ],
  },
  {
    slug: 'vat-ereceipt-readiness-ethiopia',
    category: { en: 'Compliance & Finance', am: 'ግብር እና ፋይናንስ' },
    readTime: { en: '5 min read', am: '5 ደቂቃ ንባብ' },
    publishedAt: '2026-10-28',
    title: {
      en: 'Preparing Your Inventory & Billing Records for VAT & E-Receipt Workflows',
      am: 'የክምችት እና የሽያጭ መዝገብዎን ለVAT እና የኤሌክትሮኒክ ደረሰኝ ማዘጋጀት',
    },
    excerpt: {
      en: 'Practical steps for structuring SKU tax categories, purchase invoices, and monthly audit exports before tax deadlines.',
      am: 'ከግብር ቀነ-ገደብ በፊት የምርት የታክስ ምድቦችን፣ የግዢ ደረሰኞችን እና ወርሃዊ ሪፖርቶችን ማደራጀት።',
    },
    sections: [
      {
        heading: {
          en: 'Standardize product tax classes early',
          am: 'የምርት የታክስ ምድቦችን አስቀድሞ ማስተካከል',
        },
        body: {
          en: 'Separating VAT-taxable items from exempt items at the SKU catalog level prevents cashier guesswork and ensures every sales summary matches your accountant’s monthly filing.',
          am: 'VAT የሚከፈልባቸውን እና ከVAT ነጻ የሆኑ ምርቶችን በካታሎግ ደረጃ መለየት ስህተትን ይቀንሳል፤ የሂሳብ ሪፖርቶችም ከወርሃዊ ማስታወቂያ ጋር እንዲገጥሙ ያደርጋል።',
        },
      },
      {
        heading: {
          en: 'Link supplier purchase invoices to stock valuation',
          am: 'የአቅራቢ ግዢ ደረሰኞችን ከክምችት ዋጋ ጋር ማገናኘት',
        },
        body: {
          en: 'Recording supplier TINs, purchase invoice references, and landed costs in the same system as sales gives your finance team a clean paper trail for input VAT and gross margin.',
          am: 'የአቅራቢ TIN እና የግዢ ደረሰኝ መለያዎችን በሽያጭ ሲስተሙ ውስጥ መመዝገብ ለሂሳብ ቡድኑ ግልጽ የግብር እና የትርፍ መዝገብ ይሰጣል።',
        },
      },
    ],
  },
  {
    slug: 'choosing-erp-multi-branch-ethiopia',
    category: { en: 'Buyer’s Guide', am: 'የገዢ መመሪያ' },
    readTime: { en: '6 min read', am: '6 ደቂቃ ንባብ' },
    publishedAt: '2026-10-05',
    title: {
      en: 'How to Choose an ERP System for Multi-Branch Shops & Pharmacies',
      am: 'ብዙ ቅርንጫፎች ላሏቸው ሱቆች እና ፋርማሲዎች ትክክለኛውን ኢአርፒ እንዴት መምረጥ ይቻላል?',
    },
    excerpt: {
      en: 'Five evaluation questions every Ethiopian SME owner should ask before committing to an annual software subscription.',
      am: 'ዓመታዊ የሶፍትዌር ደንበኝነት ከመጀመርዎ በፊት መጠየቅ ያለብዎት አምስት ወሳኝ ጥያቄዎች።',
    },
    sections: [
      {
        heading: {
          en: '1. Does it work when connectivity drops?',
          am: '1. ኢንተርኔት ሲቋረጥ ይሰራል?',
        },
        body: {
          en: 'Insist on seeing offline checkout tested live, not just on slides. Confirm how receipts print and how stock reconciles once the branch reconnects.',
          am: 'ኦፍላይን ሽያጭን በተግባር ተፈትኖ ይመልከቱ፤ ደረሰኝ እንዴት እንደሚታተም እና ግንኙነት ሲመለስ እንዴት እንደሚመሳሰል ያረጋግጡ።',
        },
      },
      {
        heading: {
          en: '2. Can non-technical staff learn it in one afternoon?',
          am: '2. ሰራተኞች በአጭር ጊዜ ሊለምዱት ይችላሉ?',
        },
        body: {
          en: 'Overly complex foreign ERPs fail on the shop floor when cashiers struggle with English-only menus or cluttered forms. Look for local training, clear workflows, and transparent ETB pricing.',
          am: 'ውስብስብ የውጭ ሲስተሞች ለዕለት ተዕለት ሰራተኞች አስቸጋሪ ሊሆኑ ይችላሉ። የሀገር ውስጥ ስልጠና፣ ግልጽ አሰራር እና በብር የቀረበ ግልጽ ዋጋ ይምረጡ።',
        },
      },
    ],
  },
]

export type ChangelogEntry = {
  version: string
  status: 'released' | 'in_development' | 'planned'
  title: Record<Locale, string>
  summary: Record<Locale, string>
}

export const PRODUCT_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'Mela ERP Core',
    status: 'released',
    title: {
      en: 'Mela ERP core',
      am: 'የመላ ኢአርፒ መሠረታዊ ስርዓት',
    },
    summary: {
      en: 'Contact the team to confirm which current modules and workflows are available for your requirements.',
      am: 'ለፍላጎትዎ የሚያገለግሉ የአሁኑ ሞጁሎችን እና የስራ ሂደቶችን ለማረጋገጥ ቡድኑን ያግኙ።',
    },
  },
  {
    version: 'Mela Mobile Owner App',
    status: 'planned',
    title: {
      en: 'Potential mobile owner app',
      am: 'ሊታቀድ የሚችል የባለቤት ሞባይል መተግበሪያ',
    },
    summary: {
      en: 'A possible mobile view for owners; scope and availability have not been confirmed.',
      am: 'ለባለቤቶች የሞባይል እይታ ሊታሰብ ይችላል፤ ወሰኑና መኖሩ ገና አልተረጋገጡም።',
    },
  },
  {
    version: 'Local Payment & E-Receipt Sync',
    status: 'planned',
    title: {
      en: 'Potential local payment and e-receipt integrations',
      am: 'ሊታቀዱ የሚችሉ የአገር ውስጥ ክፍያ እና ኢ-ደረሰኝ ውህደቶች',
    },
    summary: {
      en: 'Possible integrations may be discussed for a project; supported providers and availability are unconfirmed.',
      am: 'ለፕሮጀክት ሊወያዩባቸው የሚችሉ ውህደቶች ናቸው፤ የሚደገፉ አቅራቢዎችና መኖራቸው አልተረጋገጡም።',
    },
  },
  {
    version: 'Custom Industry APIs',
    status: 'planned',
    title: {
      en: 'Potential custom integration APIs',
      am: 'ሊታቀዱ የሚችሉ ብጁ የውህደት APIs',
    },
    summary: {
      en: 'Custom API scope can be discussed; no endpoint availability or delivery date is promised.',
      am: 'ብጁ የAPI ወሰን ሊወያይ ይችላል፤ የመጨረሻ ነጥቦች መኖር ወይም የማቅረቢያ ቀን ዋስትና አይደለም።',
    },
  },
]

export type HelpArticle = {
  id: string
  category: Record<Locale, string>
  question: Record<Locale, string>
  answer: Record<Locale, string>
}

export const HELP_CENTER_ARTICLES: HelpArticle[] = [
  {
    id: 'offline-pos-setup',
    category: { en: 'POS & Offline Sync', am: 'POS እና ኦፍላይን' },
    question: {
      en: 'How does Mela ERP handle sales when internet is down?',
      am: 'ኢንተርኔት ሲቋረጥ መላ ኢአርፒ ሽያጮችን እንዴት ይይዛል?',
    },
    answer: {
      en: 'Offline behavior can depend on the configured devices and workflows. Ask the team to demonstrate the exact sales, receipt, and synchronization steps for your setup.',
      am: 'የኦፍላይን አሰራር በተዋቀሩ መሣሪያዎች እና የስራ ሂደቶች ላይ ሊመሰረት ይችላል። ለሲስተምዎ የሽያጭ፣ ደረሰኝ እና ማመሳሰል ሂደቶችን በማሳያ እንዲያሳዩዎት ቡድኑን ይጠይቁ።',
    },
  },
  {
    id: 'add-branch',
    category: { en: 'Branches & Users', am: 'ቅርንጫፎች እና ተጠቃሚዎች' },
    question: {
      en: 'How do I add a new branch or cashier account?',
      am: 'አዲስ ቅርንጫፍ ወይም የተጠቃሚ መለያ እንዴት መጨመር እችላለሁ?',
    },
    answer: {
      en: 'Available branch and user limits depend on the agreed product scope. Contact the team to confirm how account changes are handled.',
      am: 'የቅርንጫፍ እና የተጠቃሚ ገደቦች በተስማሙበት የምርት ወሰን ላይ ይመሰረታሉ። የመለያ ለውጦች እንዴት እንደሚደረጉ ለማረጋገጥ ቡድኑን ያግኙ።',
    },
  },
  {
    id: 'data-import',
    category: { en: 'Onboarding', am: 'አጀማመር (Onboarding)' },
    question: {
      en: 'Can we import our existing Excel product list into Mela ERP?',
      am: 'አሁን ያለንን የኤክሴል የምርት ዝርዝር ወደ መላ ኢአርፒ ማስገባት እንችላለን?',
    },
    answer: {
      en: 'Import options and onboarding assistance depend on the data format and agreed scope. Share a sample file with the team to confirm what can be migrated.',
      am: 'የመረጃ ማስገቢያ አማራጮች እና የአጀማመር ድጋፍ በመረጃው ቅርጸት እና በተስማሙበት ወሰን ላይ ይመሰረታሉ። ምን ማስገባት እንደሚቻል ለማረጋገጥ የምሳሌ ፋይል ያጋሩ።',
    },
  },
  {
    id: 'billing-renewal',
    category: { en: 'Subscriptions & Billing', am: 'ደንበኝነት እና ክፍያ' },
    question: {
      en: 'What payment methods are accepted and what happens if renewal is delayed?',
      am: 'ምን አይነት የክፍያ ዘዴዎች ይቀበላሉ? እድሳት ቢዘገይስ?',
    },
    answer: {
      en: 'Accepted payment methods, renewal notices, grace periods, and account-access rules are defined in the applicable written subscription terms. Confirm these details before subscribing.',
      am: 'የሚቀበሉ የክፍያ ዘዴዎች፣ የእድሳት ማሳሰቢያዎች፣ የእፎይታ ጊዜዎች እና የመለያ መዳረሻ ህጎች በተፈጻሚው የደንበኝነት ውል ውስጥ ይገለጻሉ። ከመመዝገብዎ በፊት እነዚህን ዝርዝሮች ያረጋግጡ።',
    },
  },
]
