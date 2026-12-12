'use client'

import { track } from '@vercel/analytics'

export type AnalyticsEventName =
  | 'cta_click'
  | 'whatsapp_click'
  | 'telegram_click'
  | 'phone_click'
  | 'portal_click'
  | 'pricing_billing_toggle'
  | 'plan_select'
  | 'form_submit'
  | 'form_error'
  | 'map_load'
  | 'checklist_download'

export function trackEvent(name: AnalyticsEventName, properties?: Record<string, string | number | boolean>) {
  try {
    if (typeof window !== 'undefined') {
      track(name, properties)
    }
  } catch {
    // Analytics must never interrupt user actions
  }
}
