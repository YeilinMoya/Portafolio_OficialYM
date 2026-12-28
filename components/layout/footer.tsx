'use client'

import { ArrowUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PixelMark } from '@/components/ui/pixel-mark'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-line bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <PixelMark className="size-5 shrink-0 text-mint" />
          <div>
            <p className="font-display text-sm text-bone">{t('footer.rights', { year })}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t('footer.builtWith')}</p>
          </div>
        </div>

        <a
          href="#inicio"
          className="inline-flex items-center gap-2 self-start border-2 border-line px-3 py-2 font-display text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-mint hover:text-mint sm:self-auto"
        >
          <ArrowUp aria-hidden="true" className="size-3.5" />
          {t('footer.backToTop')}
        </a>
      </div>
    </footer>
  )
}
