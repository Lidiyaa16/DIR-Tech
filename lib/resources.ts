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
          en: '1. Does it support the workflows we need?',
          am: '1. የምንፈልገውን የስራ ሂደቶች ይደግፋል?',
        },
        body: {
          en: 'Ask for a live demonstration of the sales, inventory, and reporting workflows you expect to use.',
          am: 'ለመጠቀም የሚፈልጉትን የሽያጭ፣ የክምችት እና የሪፖርት ሂደቶች በቀጥታ ማሳያ ይጠይቁ።',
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
      en: 'Yes. Mela ERP allows customers to import their existing Excel product lists, provided the files follow the supported data format and import requirements. The system allows users to import supported files.',
      am: 'አዎ። መላ ኢአርፒ ደንበኞች ያለውን የኤክሴል የምርት ዝርዝር እንዲያስገቡ ይፈቅዳል፤ ፋይሎቹ የተደገፈውን የመረጃ ቅርጸት እና የማስገቢያ መስፈርቶች መከተል አለባቸው። ስርዓቱ ተጠቃሚዎች የተደገፉ ፋይሎችን እንዲያስገቡ ይፈቅዳል።',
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
