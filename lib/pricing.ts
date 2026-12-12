import type { Locale } from './site-config'

export type PricingTier = {
  id: 'starter' | 'business' | 'enterprise'
  name: Record<Locale, string>
  description: Record<Locale, string>
  limits: Record<Locale, string[]>
  features: Record<Locale, string[]>
  cta: Record<Locale, string>
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: {
      en: 'Starter',
      am: 'ስታርተር (Starter)',
    },
    description: {
      en: 'A starting point for businesses discussing their Mela ERP requirements.',
      am: 'የሜላ ኢአርፒ ፍላጎታቸውን ለሚወያዩ ንግዶች የመነሻ አማራጭ።',
    },
    limits: {
      en: ['Locations', 'User accounts', 'Modules'],
      am: ['ቅርንጫፎች', 'የተጠቃሚ መለያዎች', 'ሞጁሎች'],
    },
    features: {
      en: [
        'Offline-capable POS workflows',
        'Sales & purchase tracking',
        'Inventory alerts and expiry tracking',
      ],
      am: [
        'ያለ ኢንተርኔት የሚቀጥሉ የPOS ሂደቶች',
        'የሽያጭ እና የግዢ ቁጥጥር',
        'የክምችት ማሳወቂያዎች እና የማብቂያ ቀን ክትትል',
      ],
    },
    cta: {
      en: 'Request a written quote',
      am: 'የጽሑፍ የዋጋ ጥያቄ ያቅርቡ',
    },
  },
  {
    id: 'business',
    name: {
      en: 'Business',
      am: 'ቢዝነስ (Business)',
    },
    description: {
      en: 'For organizations with broader operational and integration requirements.',
      am: 'ሰፊ የስራ ሂደት እና የውህደት ፍላጎቶች ላሏቸው ድርጅቶች።',
    },
    limits: {
      en: ['Locations', 'User accounts', 'Modules'],
      am: ['ቅርንጫፎች', 'የተጠቃሚ መለያዎች', 'ሞጁሎች'],
    },
    features: {
      en: [
        'Everything in Starter',
        'Multi-branch inventory workflows',
        'Inter-branch stock transfers',
        'Financial and operational reporting',
        'User permissions and activity records',
      ],
      am: [
        'በስታርተር ውስጥ ያሉት ሁሉም',
        'የብዙ ቅርንጫፍ የክምችት ሂደቶች',
        'በቅርንጫፎች መካከል የዕቃ ዝውውር',
        'የፋይናንስ እና የስራ ሪፖርቶች',
        'የተጠቃሚ ፈቃዶች እና የእንቅስቃሴ መዝገቦች',
      ],
    },
    cta: {
      en: 'Request a written quote',
      am: 'የጽሑፍ የዋጋ ጥያቄ ያቅርቡ',
    },
  },
  {
    id: 'enterprise',
    name: {
      en: 'Enterprise',
      am: 'ኢንተርፕራይዝ (Enterprise)',
    },
    description: {
      en: 'For multi-branch manufacturers, import/export groups, and organizations needing custom workflows.',
      am: 'ብጁ አሰራር እና ውህደት ለሚፈልጉ አምራቾች፣ አስመጪ/ላኪዎች እና ትላልቅ ድርጅቶች።',
    },
    limits: {
      en: ['Locations', 'User accounts', 'Integrations'],
      am: ['ቅርንጫፎች', 'የተጠቃሚ መለያዎች', 'ውህደቶች'],
    },
    features: {
      en: [
        'Everything in Business',
        'Custom workflow requirements',
        'Integration requirements discussed by scope',
      ],
      am: [
        'በቢዝነስ ውስጥ ያሉት ሁሉም',
        'ብጁ የስራ ፍሰት ፍላጎቶች',
        'የውህደት ፍላጎቶች በስራ ወሰን መሰረት ይወያያሉ',
      ],
    },
    cta: {
      en: 'Request custom quote',
      am: 'ብጁ ዋጋ ይጠይቁ',
    },
  },
]

export type PricingAddon = {
  name: Record<Locale, string>
  price: Record<Locale, string>
  note: Record<Locale, string>
}

export const PRICING_ADDONS: PricingAddon[] = [
  {
    name: { en: 'Additional branch location', am: 'ተጨማሪ ቅርንጫፍ' },
    price: { en: 'Quoted by scope', am: 'በስራ ወሰን መሰረት የሚቀርብ' },
    note: { en: 'Availability and scope are confirmed in the quote.', am: 'መኖሩ እና ወሰኑ በዋጋ ጥያቄው ውስጥ ይረጋገጣሉ።' },
  },
  {
    name: { en: 'Extra user seat', am: 'ተጨማሪ የተጠቃሚ ፈቃድ' },
    price: { en: 'Quoted by scope', am: 'በስራ ወሰን መሰረት የሚቀርብ' },
    note: { en: 'Availability and scope are confirmed in the quote.', am: 'መኖሩ እና ወሰኑ በዋጋ ጥያቄው ውስጥ ይረጋገጣሉ።' },
  },
  {
    name: { en: 'Online product catalogue', am: 'የኦንላይን ምርት ካታሎግ' },
    price: { en: 'Quoted by scope', am: 'በስራ ወሰን መሰረት የሚቀርብ' },
    note: { en: 'Availability and scope are confirmed in the quote.', am: 'መኖሩ እና ወሰኑ በዋጋ ጥያቄው ውስጥ ይረጋገጣሉ።' },
  },
  {
    name: { en: 'Initial data migration & on-site training', am: 'የመረጃ ሽግግር እና የቦታው ላይ ስልጠና' },
    price: { en: 'Custom one-time', am: 'በአንድ ጊዜ ስምምነት' },
    note: { en: 'Availability and scope are confirmed in the quote.', am: 'መኖሩ እና ወሰኑ በዋጋ ጥያቄው ውስጥ ይረጋገጣሉ።' },
  },
]

export const COMPARISON_ROWS: {
  feature: Record<Locale, string>
  starter: Record<Locale, string>
  business: Record<Locale, string>
  enterprise: Record<Locale, string>
}[] = [
  {
    feature: { en: 'Offline POS & auto-sync', am: 'ያለ ኢንተርኔት POS እና ማመሳሰል' },
    starter: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    business: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    enterprise: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
  },
  {
    feature: { en: 'Multi-branch stock transfers', am: 'የብዙ ቅርንጫፍ ዕቃ ዝውውር' },
    starter: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    business: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    enterprise: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
  },
  {
    feature: { en: 'Online customer catalogue', am: 'የኦንላይን ምርት ካታሎግ' },
    starter: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    business: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    enterprise: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
  },
  {
    feature: { en: 'Automated reports', am: 'ራስ-ሰር ሪፖርቶች' },
    starter: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    business: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    enterprise: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
  },
  {
    feature: { en: 'Local payment / e-receipt export', am: 'የሀገር ውስጥ ክፍያ / ደረሰኝ ውህደት' },
    starter: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    business: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
    enterprise: { en: 'Confirm in quote', am: 'በዋጋ ጥያቄ ይረጋገጣል' },
  },
  {
    feature: { en: 'Support response commitments', am: 'የድጋፍ ምላሽ ቃል ኪዳን' },
    starter: { en: 'Agreed in writing', am: 'በጽሑፍ ይስማማሉ' },
    business: { en: 'Agreed in writing', am: 'በጽሑፍ ይስማማሉ' },
    enterprise: { en: 'Agreed in writing', am: 'በጽሑፍ ይስማማሉ' },
  },
]

