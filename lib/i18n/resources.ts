import en from '@/locales/en.json'
import es from '@/locales/es.json'
import type { Locale } from './settings'

export const messages = { es, en } as const

export const resources = {
  es: { translation: es },
  en: { translation: en },
} as const satisfies Record<Locale, { translation: typeof es }>
