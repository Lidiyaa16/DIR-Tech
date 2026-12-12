import type { Locale } from '@/lib/site-config'
import { am } from './am'
import { en, type Dictionary } from './en'

export type { Dictionary }
export const dictionaries: Record<Locale, Dictionary> = { en, am }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
