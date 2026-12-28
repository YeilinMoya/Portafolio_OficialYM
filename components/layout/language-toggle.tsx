'use client'

import { useTranslation } from 'react-i18next'
import { locales, type Locale } from '@/lib/i18n/settings'
import { useLocale } from '@/lib/i18n/use-locale'

const optionLabels: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
}

export function LanguageToggle() {
  const { t } = useTranslation()
  const { locale, setLocale } = useLocale()

  return (
    <div
      role="group"
      aria-label={t('a11y.language')}
      className="flex items-center border-2 border-line bg-ink p-0.5"
    >
      {locales.map((option) => {
        const active = locale === option

        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            onClick={() => setLocale(option)}
            className={`h-8 min-w-9 px-2 font-display text-xs font-bold uppercase tracking-wider transition-colors ${
              active ? 'bg-mint text-ink' : 'text-muted-foreground hover:text-bone'
            }`}
          >
            {optionLabels[option]}
          </button>
        )
      })}
    </div>
  )
}
