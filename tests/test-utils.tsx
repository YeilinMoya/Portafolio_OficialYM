import { render } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { createI18n } from '@/lib/i18n/client'
import { defaultLocale, type Locale } from '@/lib/i18n/settings'

export function renderWithI18n(ui: ReactElement, { locale = defaultLocale }: { locale?: Locale } = {}) {
  const i18n = createI18n(locale)

  function Wrapper({ children }: { children: ReactNode }) {
    return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
  }

  return { i18n, ...render(ui, { wrapper: Wrapper }) }
}
