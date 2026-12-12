export type Locale = 'en' | 'am'

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || ''
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '')

const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || '+251 911 530 217'
const phoneDigits = rawPhone.replace(/[^\d+]/g, '')
const mapCoords = process.env.NEXT_PUBLIC_OFFICE_MAP_COORDS?.trim().split(',').map(Number)

export const CONTACT = {
  companyName: 'Dir Technologies PLC',
  companyNameAm: 'ዲር ቴክኖሎጂስ ኃ.የተ.የግ.ማ',
  productName: 'Mela ERP',
  productNameAm: 'ሜላ ኢአርፒ',
  phone: rawPhone,
  phoneHref: `tel:${phoneDigits}`,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '',
  companyDomain: SITE_URL.replace(/^https?:\/\//, ''),
  companyWebsiteHref: SITE_URL,
  productDomain: 'mela.et',
  productWebsiteHref: 'https://mela.et',
  portalHref: process.env.NEXT_PUBLIC_PORTAL_URL?.trim() || '',
  whatsappHref: process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || 'https://wa.me/251911530217',
  telegramHref: process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() || '',
  facebookHref: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || '',
  linkedinHref: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || '',
  tin: process.env.NEXT_PUBLIC_COMPANY_TIN?.trim() || '',
  registration: process.env.NEXT_PUBLIC_COMPANY_REG?.trim() || '',
  officeHoursEn: process.env.NEXT_PUBLIC_OFFICE_HOURS_EN?.trim() || '',
  officeHoursAm: process.env.NEXT_PUBLIC_OFFICE_HOURS_AM?.trim() || '',
  addressEn: process.env.NEXT_PUBLIC_COMPANY_ADDRESS_EN?.trim() || '',
  addressAm: process.env.NEXT_PUBLIC_COMPANY_ADDRESS_AM?.trim() || '',
  mapCoords:
    mapCoords && mapCoords.length === 2 && mapCoords.every(Number.isFinite)
      ? { lat: mapCoords[0], lng: mapCoords[1] }
      : null,
} as const

export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (locale === 'en') return normalized
  return normalized === '/' ? '/am' : `/am${normalized}`
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const withoutAm = clean === '/am' ? '/' : clean.startsWith('/am/') ? clean.slice(3) : clean
  return localePath(targetLocale, withoutAm)
}

export function canonicalUrl(locale: Locale, path = '/'): string {
  const localized = localePath(locale, path)
  return SITE_URL ? (localized === '/' ? SITE_URL : `${SITE_URL}${localized}`) : localized
}
