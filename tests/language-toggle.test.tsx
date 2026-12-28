import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useTranslation } from 'react-i18next'
import { beforeEach, describe, expect, it } from 'vitest'
import { LanguageToggle } from '@/components/layout/language-toggle'
import { renderWithI18n } from './test-utils'

function SampleCopy() {
  const { t } = useTranslation()
  return <p>{t('nav.proyectos')}</p>
}

describe('LanguageToggle', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.cookie = 'ym-locale=; path=/; max-age=0'
    document.documentElement.lang = 'es'
  })

  it('switches the active language, updates the copy and persists the choice', async () => {
    const user = userEvent.setup()
    const { i18n } = renderWithI18n(
      <>
        <LanguageToggle />
        <SampleCopy />
      </>,
    )

    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Proyectos')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(i18n.language).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Yeilin Moya · Junior Full Stack Developer')
    expect(document.cookie).toContain('ym-locale=en')
    expect(window.localStorage.getItem('ym-locale')).toBe('en')
  })
})
