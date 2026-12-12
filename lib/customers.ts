import type { Locale } from './site-config'

export type CaseStudyScenario = {
  id: string
  industry: Record<Locale, string>
  title: Record<Locale, string>
  challenge: Record<Locale, string>
  solution: Record<Locale, string>
  outcomes: Record<Locale, string[]>
  isIllustrativeProfile: boolean
}

export type VerifiedClientLogo = {
  name: string
  sector: string
  logoSrc?: string
}

/**
 * Populate this array with approved client logos and testimonials once signed off
 * by the respective clients. Empty by default so no unverified names are published.
 */
export const VERIFIED_CLIENTS: VerifiedClientLogo[] = []

export type ClientTestimonial = {
  quote: Record<Locale, string>
  author: string
  role: Record<Locale, string>
  company: string
}

export const VERIFIED_TESTIMONIALS: ClientTestimonial[] = []

/**
 * Illustrative workflow questions only; these are not client deployments or
 * evidence of product availability or customer outcomes.
 */
export const INDUSTRY_CASE_PROFILES: CaseStudyScenario[] = [
  {
    id: 'pharmacy-network',
    industry: { en: 'Healthcare & Pharmacy', am: 'ጤና እና ፋርማሲ' },
    title: {
      en: 'Multi-branch pharmacy inventory & expiry control',
      am: 'የብዙ ቅርንጫፍ ፋርማሲ ክምችት እና የአገልግሎት ጊዜ ቁጥጥር',
    },
    challenge: {
      en: 'A pharmacy may need to coordinate stock and expiry checks across counters or locations.',
      am: 'ፋርማሲ በተለያዩ መሸጫ ቦታዎች ወይም ቅርንጫፎች ያለውን ክምችት እና የማብቂያ ቀን ክትትል ማስተባበር ሊያስፈልገው ይችላል።',
    },
    solution: {
      en: 'Use a product demo to verify which inventory, expiry, branch-transfer, and offline POS workflows are currently supported.',
      am: 'የክምችት፣ የማብቂያ ቀን፣ የቅርንጫፍ ዝውውር እና የኦፍላይን POS ሂደቶች አሁን እንደሚደገፉ በምርት ማሳያ ያረጋግጡ።',
    },
    outcomes: {
      en: [
        'Can the product flag low stock or approaching expiry for your catalogue?',
        'Which sales and tax reports are currently available?',
        'How does the POS behave during internet interruptions on your devices?',
      ],
      am: [
        'ምርቱ ዝቅተኛ ክምችትን ወይም የሚያበቃ ጊዜን ማሳወቅ ይችላል?',
        'አሁን ምን የሽያጭ እና የታክስ ሪፖርቶች ይገኛሉ?',
        'በመሣሪያዎ ላይ ኢንተርኔት ሲቋረጥ POS እንዴት ይሰራል?',
      ],
    },
    isIllustrativeProfile: true,
  },
  {
    id: 'retail-wholesale',
    industry: { en: 'Retail & Wholesale', am: 'ችርቻሮ እና ጅምላ' },
    title: {
      en: 'Connecting in-store POS with an online product catalogue',
      am: 'የሱቅ POS ሽያጭን ከኦንላይን የምርት ካታሎግ ጋር ማገናኘት',
    },
    challenge: {
      en: 'A retailer may want to manage pricing, availability, and purchasing across in-store and online channels.',
      am: 'ችርቻሮ ንግድ ዋጋን፣ የምርት መኖርን እና ግዢን በሱቅ እና በኦንላይን መንገዶች ማስተዳደር ሊፈልግ ይችላል።',
    },
    solution: {
      en: 'Ask whether the current product scope includes an online catalogue, stock updates, and purchase or supplier records.',
      am: 'አሁን ያለው የምርት ወሰን የኦንላይን ካታሎግ፣ የክምችት ዝማኔ እና የግዢ ወይም የአቅራቢ መዝገቦችን እንደሚያካትት ይጠይቁ።',
    },
    outcomes: {
      en: [
        'Can the product catalogue be shared online? Confirm current availability.',
        'Which purchase and supplier records are available in your proposed scope?',
        'Review relevant report types during a product demonstration.',
      ],
      am: [
        'የምርት ካታሎግ በኦንላይን ሊጋራ ይችላል? አሁን ያለውን መኖር ያረጋግጡ።',
        'በታቀደው ወሰን ውስጥ ምን የግዢ እና የአቅራቢ መዝገቦች ይገኛሉ?',
        'በምርት ማሳያ ወቅት ተዛማጅ የሪፖርት አይነቶችን ይመርምሩ።',
      ],
    },
    isIllustrativeProfile: true,
  },
  {
    id: 'hospitality-hotels',
    industry: { en: 'Hotels & Guest Houses', am: 'ሆቴሎች እና የእንግዳ ማረፊያዎች' },
    title: {
      en: 'Unified front-desk, restaurant POS, and procurement control',
      am: 'የእንግዳ መቀበያ፣ የምግብ ቤት POS እና የግዢ ቁጥጥር በአንድ ላይ',
    },
    challenge: {
      en: 'A hospitality business may need to coordinate point-of-sale, stock, and purchasing workflows.',
      am: 'የመስተንግዶ ንግድ የሽያጭ መመዝገቢያ፣ ክምችት እና የግዢ ሂደቶችን ማስተባበር ሊያስፈልገው ይችላል።',
    },
    solution: {
      en: 'Ask the team to demonstrate any available POS, stock, and purchasing workflows for the proposed setup.',
      am: 'ለታቀደው ውቅር የሚገኙ የPOS፣ የክምችት እና የግዢ ሂደቶችን እንዲያሳዩ ቡድኑን ይጠይቁ።',
    },
    outcomes: {
      en: [
        'Which payment records and methods are supported?',
        'Can stock and purchasing workflows fit the business? Verify in a demo.',
        'Is remote reporting available for the proposed plan and setup?',
      ],
      am: [
        'ምን የክፍያ መዝገቦች እና ዘዴዎች ይደገፋሉ?',
        'የክምችት እና የግዢ ሂደቶች ለንግዱ ይስማማሉ? በማሳያ ያረጋግጡ።',
        'ለታቀደው ጥቅል እና ውቅር የርቀት ሪፖርት መኖሩን ያረጋግጡ።',
      ],
    },
    isIllustrativeProfile: true,
  },
]
