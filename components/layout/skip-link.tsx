'use client'

import { useTranslation } from 'react-i18next'

export function SkipLink() {
  const { t } = useTranslation()

  return (
    <a
      href="#contenido"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-mint focus:bg-ink focus:px-4 focus:py-3 focus:font-display focus:text-sm focus:font-bold focus:uppercase focus:tracking-wider focus:text-mint"
    >
      {t('a11y.skipToContent')}
    </a>
  )
}
