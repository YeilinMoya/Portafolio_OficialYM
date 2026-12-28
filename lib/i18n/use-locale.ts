'use client'

import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { messages } from './resources'
import { defaultLocale, isLocale, localeCookieName, localeStorageKey, type Locale } from './settings'

function syncDocumentMetadata(locale: Locale) {
  const { title, description } = messages[locale].meta
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
}

function persistLocale(locale: Locale) {
  document.cookie = `${localeCookieName}=${locale}; path=/; max-age=31536000; samesite=lax`
  document.documentElement.lang = locale
  syncDocumentMetadata(locale)

  try {
    window.localStorage.setItem(localeStorageKey, locale)
  } catch {
    // Storage can be blocked in embedded contexts; the cookie and in-memory state still work.
  }
}

export function useLocale() {
  const { i18n } = useTranslation()
  const current = i18n.resolvedLanguage ?? i18n.language
  const locale: Locale = isLocale(current) ? current : defaultLocale

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) {
        return
      }

      void i18n.changeLanguage(next)
      persistLocale(next)
    },
    [i18n, locale],
  )

  return { locale, setLocale }
}
