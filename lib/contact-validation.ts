export type InquiryIntent = 'sales' | 'trial' | 'support' | 'partners' | 'subscription' | 'newsletter'

export type ContactPayload = {
  intent?: string
  name?: string
  company?: string
  email?: string
  phone?: string
  service?: string
  plan?: string
  billing?: string
  paymentMethod?: string
  message?: string
  consent?: boolean
  locale?: string
  /** Honeypot field: must remain empty */
  website?: string
}

export type ContactFieldErrorKey = 'name' | 'email' | 'phone' | 'message' | 'consent'

export type ValidationResult =
  | {
      valid: true
      data: {
        intent: InquiryIntent
        name: string
        company: string
        email: string
        phone: string
        service: string
        plan: string
        billing: string
        paymentMethod: string
        message: string
        consent: boolean
        locale: 'en' | 'am'
      }
    }
  | {
      valid: false
      errors: Partial<Record<ContactFieldErrorKey, true>>
    }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const VALID_INTENTS = new Set<InquiryIntent>(['sales', 'trial', 'support', 'partners', 'subscription', 'newsletter'])

export function isValidEmail(email: string): boolean {
  return email.length <= 160 && EMAIL_RE.test(email)
}

export function isValidPhone(phone: string): boolean {
  const normalized = phone.replace(/[\s\-().]/g, '')
  return /^(?:\+2519\d{8}|09\d{8})$/.test(normalized)
}

function cleanText(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : ''
}

export function validateContactPayload(input: ContactPayload): ValidationResult {
  const rawIntent = cleanText(input.intent, 24) as InquiryIntent
  const intent: InquiryIntent = VALID_INTENTS.has(rawIntent) ? rawIntent : 'sales'
  const locale = input.locale === 'am' ? 'am' : 'en'

  const email = cleanText(input.email, 160)

  if (intent === 'newsletter') {
    if (!email || !isValidEmail(email)) {
      return { valid: false, errors: { email: true } }
    }
    if (!input.consent) {
      return { valid: false, errors: { consent: true } }
    }
    return {
      valid: true,
      data: {
        intent,
        name: 'Newsletter Subscriber',
        company: '',
        email,
        phone: '',
        service: 'newsletter',
        plan: '',
        billing: '',
        paymentMethod: '',
        message: 'Subscribed to Dir Technologies PLC product & VAT updates.',
        consent: true,
        locale,
      },
    }
  }

  const name = cleanText(input.name, 120)
  const company = cleanText(input.company, 120)
  const phone = cleanText(input.phone, 40)
  const service = cleanText(input.service, 80)
  const plan = cleanText(input.plan, 80)
  const billing = cleanText(input.billing, 20)
  const paymentMethod = cleanText(input.paymentMethod, 80)
  const message = cleanText(input.message, 3000)
  const consent = Boolean(input.consent)

  const errors: Partial<Record<ContactFieldErrorKey, true>> = {}

  if (name.length < 2) errors.name = true
  if (email && !isValidEmail(email)) errors.email = true
  if (!isValidPhone(phone)) errors.phone = true
  if (message.length < 10) errors.message = true
  if (!consent) errors.consent = true

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors }
  }

  return {
    valid: true,
    data: {
      intent,
      name,
      company,
      email,
      phone,
      service,
      plan,
      billing,
      paymentMethod,
      message,
      consent,
      locale,
    },
  }
}
