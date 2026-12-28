import { createInstance, type i18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'
import { defaultLocale, locales, type Locale } from './settings'

export function createI18n(locale: Locale): i18n {
  const instance = createInstance()

  void instance.use(initReactI18next).init({
    resources,
    lng: locale,
    fallbackLng: defaultLocale,
    supportedLngs: locales,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    returnEmptyString: true,
    initAsync: false,
  })

  return instance
}
