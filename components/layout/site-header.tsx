'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useActiveSection } from '@/hooks/use-active-section'
import { LanguageToggle } from '@/components/layout/language-toggle'
import { PixelMark } from '@/components/ui/pixel-mark'

const SECTION_IDS = ['inicio', 'proyectos', 'stack', 'sobre-mi', 'contacto'] as const

const NAV_ITEMS = [
  { id: 'inicio', href: '#inicio', labelKey: 'nav.inicio' },
  { id: 'proyectos', href: '#proyectos', labelKey: 'nav.proyectos' },
  { id: 'stack', href: '#stack', labelKey: 'nav.stack' },
  { id: 'sobre-mi', href: '#sobre-mi', labelKey: 'nav.sobreMi' },
] as const

const MOBILE_NAV_ITEMS = [
  ...NAV_ITEMS,
  { id: 'contacto', href: '#contacto', labelKey: 'nav.contacto' },
] as const

export function SiteHeader() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" aria-label={t('a11y.home')} className="group flex shrink-0 items-center gap-2.5">
          <span className="flex size-9 items-center justify-center border-2 border-line bg-surface p-1.5 text-mint transition-colors group-hover:border-mint">
            <PixelMark className="size-full" />
          </span>
          <span className="hidden font-display text-base font-bold leading-none text-bone sm:block">
            Yeilin Moya
          </span>
        </a>

        <nav aria-label={t('a11y.primaryNav')} className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id

            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-bone' : 'text-muted-foreground hover:text-bone'
                }`}
              >
                {t(item.labelKey)}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 bg-mint"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageToggle />
          <a
            href="#contacto"
            className="hidden h-9 items-center border-2 border-mint px-3.5 font-display text-xs font-bold uppercase tracking-wider text-mint transition-colors hover:bg-mint hover:text-ink sm:inline-flex"
          >
            {t('nav.talk')}
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-9 items-center justify-center border-2 border-line text-bone transition-colors hover:border-mint hover:text-mint md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t-2 border-line bg-background md:hidden">
          <nav aria-label={t('a11y.primaryNav')} className="mx-auto max-w-6xl px-5 sm:px-8">
            {MOBILE_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line py-3.5 font-display text-sm font-bold uppercase tracking-wider text-bone transition-colors last:border-b-0 hover:text-mint"
              >
                {t(item.labelKey)}
                <span aria-hidden="true" className="size-1.5 bg-mint" />
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
