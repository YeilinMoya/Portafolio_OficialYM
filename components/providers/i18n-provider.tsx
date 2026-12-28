'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { createI18n } from '@/lib/i18n/client'
import { isLocale, localeStorageKey, type Locale } from '@/lib/i18n/settings'

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [i18n] = useState(() => createI18n(locale))

  useEffect(() => {
    let stored: string | null = null

    try {
      stored = window.localStorage.getItem(localeStorageKey)
    } catch {
      stored = null
    }

    if (isLocale(stored) && stored !== i18n.language) {
      void i18n.changeLanguage(stored)
      document.documentElement.lang = stored
    }
  }, [i18n])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
