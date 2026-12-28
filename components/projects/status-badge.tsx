'use client'

import { useTranslation } from 'react-i18next'
import type { ProjectStatus } from '@/lib/content'

const statusStyles: Record<ProjectStatus, string> = {
  live: 'border-amber bg-amber text-ink',
  online: 'border-mint bg-mint text-ink',
  thesis: 'border-bone bg-bone text-ink',
  internship: 'border-bone bg-ink text-bone',
}

export function StatusBadge({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  const { t } = useTranslation()

  return (
    <span
      className={`inline-flex items-center gap-1.5 border-2 px-2 py-1 font-display text-[10px] font-bold uppercase tracking-widest ${statusStyles[status]} ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 bg-current" />
      {t(`projects.status.${status}`)}
    </span>
  )
}
