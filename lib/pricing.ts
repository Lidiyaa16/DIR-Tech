import type { Locale } from './site-config'

export type PricingTier = {
  id: 'starter' | 'basic' | 'standard' | 'business' | 'guesthouse' | 'manufacturing' | 'medical' | 'hotel-plus' | 'premium'
  name: Record<Locale, string>
  description: Record<Locale, string>
  price: Record<Locale, string>
  limits: Record<Locale, string[]>
  features: Record<Locale, string[]>
  cta: Record<Locale, string>
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: { en: 'Starter Yearly', am: 'ስታርተር ዓመታዊ' },
    description: { en: 'For starting businesses.', am: 'ለሚጀምሩ ንግዶች።' },
    price: { en: 'Br 20,000', am: 'ብር 20,000' },
    limits: { en: ['1 location', '5 users', '200 products'], am: ['1 ቅርንጫፍ', '5 ተጠቃሚዎች', '200 ምርቶች'] },
    features: { en: ['Unlimited invoices'], am: ['ያልተገደበ ደረሰኞች'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'basic',
    name: { en: 'Basic Yearly', am: 'ቤዚክ ዓመታዊ' },
    description: { en: 'For small businesses.', am: 'ለትናንሽ ንግዶች።' },
    price: { en: 'Br 40,000', am: 'ብር 40,000' },
    limits: { en: ['3 locations', '10 users', '500 products'], am: ['3 ቅርንጫፎች', '10 ተጠቃሚዎች', '500 ምርቶች'] },
    features: { en: ['Unlimited invoices', 'Product catalogue'], am: ['ያልተገደበ ደረሰኞች', 'የምርት ካታሎግ'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'standard',
    name: { en: 'Standard Yearly', am: 'ስታንዳርድ ዓመታዊ' },
    description: { en: 'For medium businesses.', am: 'ለመካከለኛ ንግዶች።' },
    price: { en: 'Br 60,000', am: 'ብር 60,000' },
    limits: { en: ['7 locations', '20 users', '700 products'], am: ['7 ቅርንጫፎች', '20 ተጠቃሚዎች', '700 ምርቶች'] },
    features: { en: ['Unlimited invoices', 'Product catalogue'], am: ['ያልተገደበ ደረሰኞች', 'የምርት ካታሎግ'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'business',
    name: { en: 'Business Yearly', am: 'ቢዝነስ ዓመታዊ' },
    description: { en: 'For large businesses.', am: 'ለትላልቅ ንግዶች።' },
    price: { en: 'Br 100,000', am: 'ብር 100,000' },
    limits: { en: ['15 locations', '50 users', 'Unlimited products'], am: ['15 ቅርንጫፎች', '50 ተጠቃሚዎች', 'ያልተገደቡ ምርቶች'] },
    features: { en: ['Unlimited invoices', 'CRM', 'Manufacturing', 'Product catalogue'], am: ['ያልተገደበ ደረሰኞች', 'CRM', 'ማምረት', 'የምርት ካታሎግ'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'guesthouse',
    name: { en: 'Guesthouse Only', am: 'ጋስትሃውስ ብቻ' },
    description: { en: 'A focused package for guesthouses.', am: 'ለጋስትሃውሶች የተዘጋጀ ጥቅል።' },
    price: { en: 'Br 25,000', am: 'ብር 25,000' },
    limits: { en: ['1 location', '5 users', '100 products'], am: ['1 ቅርንጫፍ', '5 ተጠቃሚዎች', '100 ምርቶች'] },
    features: { en: ['Unlimited invoices', 'HMS module'], am: ['ያልተገደበ ደረሰኞች', 'የHMS ሞጁል'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'manufacturing',
    name: { en: 'Manufacturing', am: 'ማምረት' },
    description: { en: 'Yearly package for manufacturing businesses.', am: 'ለአምራች ንግዶች ዓመታዊ ጥቅል።' },
    price: { en: 'Br 75,000', am: 'ብር 75,000' },
    limits: { en: ['2 locations', '20 users', 'Unlimited products'], am: ['2 ቅርንጫፎች', '20 ተጠቃሚዎች', 'ያልተገደቡ ምርቶች'] },
    features: { en: ['Unlimited invoices', 'CRM', 'Manufacturing'], am: ['ያልተገደበ ደረሰኞች', 'CRM', 'ማምረት'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'medical',
    name: { en: 'Medical Yearly', am: 'የሕክምና ዓመታዊ' },
    description: { en: 'For medical facilities and practices.', am: 'ለሕክምና ተቋማት እና ልምዶች።' },
    price: { en: 'Br 50,000', am: 'ብር 50,000' },
    limits: { en: ['2 locations', '20 users', 'Unlimited products'], am: ['2 ቅርንጫፎች', '20 ተጠቃሚዎች', 'ያልተገደቡ ምርቶች'] },
    features: { en: ['Unlimited invoices'], am: ['ያልተገደበ ደረሰኞች'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'hotel-plus',
    name: { en: 'Hotel Plus', am: 'ሆቴል ፕላስ' },
    description: { en: 'For standard hotel operations.', am: 'ለመደበኛ ሆቴል ስራዎች።' },
    price: { en: 'Br 100,000', am: 'ብር 100,000' },
    limits: { en: ['10 locations', '50 users', 'Unlimited products'], am: ['10 ቅርንጫፎች', '50 ተጠቃሚዎች', 'ያልተገደቡ ምርቶች'] },
    features: { en: ['Unlimited invoices', 'CRM', 'HMS'], am: ['ያልተገደበ ደረሰኞች', 'CRM', 'HMS'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
  },
  {
    id: 'premium',
    name: { en: 'Premium Yearly', am: 'ፕሪሚየም ዓመታዊ' },
    description: { en: 'For large multi-business organizations.', am: 'ለትላልቅ የብዙ ንግድ ድርጅቶች።' },
    price: { en: 'Br 200,000', am: 'ብር 200,000' },
    limits: { en: ['Unlimited locations', 'Unlimited users', 'Unlimited products'], am: ['ያልተገደቡ ቅርንጫፎች', 'ያልተገደቡ ተጠቃሚዎች', 'ያልተገደቡ ምርቶች'] },
    features: { en: ['Unlimited invoices', 'CRM'], am: ['ያልተገደበ ደረሰኞች', 'CRM'] },
    cta: { en: 'Pay & Subscribe', am: 'ይክፈሉ እና ይመዝገቡ' },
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

export type ComparisonRow = {
  feature: Record<Locale, string>
  starter: Record<Locale, string>
  basic: Record<Locale, string>
  standard: Record<Locale, string>
  business: Record<Locale, string>
  guesthouse: Record<Locale, string>
  manufacturing: Record<Locale, string>
  medical: Record<Locale, string>
  hotelPlus: Record<Locale, string>
  premium: Record<Locale, string>
}

