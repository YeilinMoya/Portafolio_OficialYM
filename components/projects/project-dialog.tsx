'use client'

import { Dialog } from '@base-ui/react/dialog'
import { ExternalLink, Hourglass, X } from 'lucide-react'
import Image from 'next/image'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { Project, ProjectLinkKind } from '@/lib/content'
import { toSafeExternalUrl } from '@/lib/url'
import { ProjectGallery } from '@/components/projects/project-gallery'
import { StatusBadge } from '@/components/projects/status-badge'

const linkLabelKeys: Record<
  ProjectLinkKind,
  'projects.dialog.demo' | 'projects.dialog.code' | 'projects.dialog.live'
> = {
  demo: 'projects.dialog.demo',
  code: 'projects.dialog.code',
  live: 'projects.dialog.live',
}

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  // Keep the last project rendered while Base UI finishes the closing transition.
  const [renderedProject, setRenderedProject] = useState<Project | null>(project)

  if (project !== null && project !== renderedProject) {
    setRenderedProject(project)
  }

  return (
    <Dialog.Root
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose()
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
          {renderedProject ? (
            <ProjectDialogContent project={renderedProject} />
          ) : null}
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function ProjectDialogContent({ project }: { project: Project }) {
  const { t } = useTranslation()
  const name = t(`projects.items.${project.id}.name`)
  const role = t(`projects.items.${project.id}.role`)
  const result = t(`projects.items.${project.id}.result`)
  const { stack, gallery } = project
  const links = project.links.flatMap((link) => {
    const href = toSafeExternalUrl(link.href)
    return href ? [{ kind: link.kind, href }] : []
  })
  const inProgress = !role || stack.length === 0

  return (
    <Dialog.Popup className="relative my-auto w-full max-w-2xl border-2 border-line bg-surface text-bone shadow-[10px_10px_0_0_var(--mint)] outline-none transition-[opacity,translate] duration-200 data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0 motion-reduce:transition-none">
      <div className="flex items-center justify-between gap-3 border-b-2 border-line bg-ink px-4 py-2.5">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-mint">
          {t('projects.dialog.kicker')}
        </span>
        <Dialog.Close
          aria-label={t('projects.dialog.close')}
          className="flex size-8 items-center justify-center border-2 border-line text-muted-foreground transition-colors hover:border-mint hover:text-mint"
        >
          <X aria-hidden="true" className="size-4" />
        </Dialog.Close>
      </div>

      <div className="relative aspect-[16/7] border-b-2 border-line bg-ink">
        <Image
          src={project.image}
          alt={t('projects.imageAlt', { name })}
          fill
          sizes="(min-width: 640px) 672px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber">
            {t(`projects.items.${project.id}.kind`)}
          </span>
        </div>

        <Dialog.Title className="mt-4 font-display text-3xl text-bone sm:text-4xl">{name}</Dialog.Title>
        <Dialog.Description className="mt-3 text-base leading-relaxed text-muted-foreground">
          {t(`projects.items.${project.id}.what`)}
        </Dialog.Description>

        <dl className="mt-7 flex flex-col gap-4">
          {role ? (
            <DetailRow label={t('projects.dialog.role')}>
              <p className="text-bone">{role}</p>
            </DetailRow>
          ) : null}

          {stack.length > 0 ? (
            <DetailRow label={t('projects.dialog.stack')}>
              <ul className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-line bg-ink px-2 py-1 font-display text-xs text-bone"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </DetailRow>
          ) : null}

          {result ? (
            <DetailRow label={t('projects.dialog.result')}>
              <p className="text-bone">{result}</p>
            </DetailRow>
          ) : null}

          {gallery.length > 0 ? (
            <DetailRow label={t('projects.dialog.gallery')}>
              <ProjectGallery images={gallery} name={name} />
            </DetailRow>
          ) : null}

          {links.length > 0 ? (
            <DetailRow label={t('projects.dialog.links')}>
              <div className="flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    key={link.kind}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-line bg-ink px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-bone transition-colors hover:border-mint hover:text-mint"
                  >
                    {t(linkLabelKeys[link.kind])}
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">({t('a11y.newTab')})</span>
                  </a>
                ))}
              </div>
            </DetailRow>
          ) : null}
        </dl>

        {inProgress ? (
          <p className="mt-6 flex items-center gap-2 border border-dashed border-line px-3 py-2.5 text-sm text-muted-foreground">
            <Hourglass aria-hidden="true" className="size-4 shrink-0 text-amber" />
            {t('projects.dialog.pending')}
          </p>
        ) : null}
      </div>
    </Dialog.Popup>
  )
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 border-t border-line pt-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
      <dt className="font-display text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  )
}
