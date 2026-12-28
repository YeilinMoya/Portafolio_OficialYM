'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { projects, type Project } from '@/lib/content'
import { ProjectDialog } from '@/components/projects/project-dialog'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { StatusBadge } from '@/components/projects/status-badge'

export function Projects() {
  const { t } = useTranslation()
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const featured = projects.find((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="proyectos" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            description={t('projects.description')}
          />
        </Reveal>

        {featured ? (
          <Reveal delay={0.1} className="mt-10">
            <FeaturedProject project={featured} onOpen={setActiveProject} />
          </Reveal>
        ) : null}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <Reveal key={project.id} delay={0.08 * index} className="h-full">
              <ProjectCard project={project} onOpen={setActiveProject} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const { t } = useTranslation()
  const name = t(`projects.items.${project.id}.name`)
  const { stack } = project

  return (
    <article className="grid overflow-hidden border-2 border-line bg-surface shadow-[8px_8px_0_0_var(--amber)] md:grid-cols-[1.05fr_0.95fr]">
      <div className="relative min-h-56 border-b-2 border-line bg-ink md:min-h-full md:border-b-0 md:border-r-2">
        <Image
          src={project.image}
          alt={t('projects.imageAlt', { name })}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover"
        />
        <StatusBadge status={project.status} className="absolute left-4 top-4" />
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="font-display text-[11px] font-bold uppercase tracking-widest text-amber">
          {t(`projects.items.${project.id}.kind`)}
        </p>
        <h3 className="mt-3 font-display text-3xl text-bone sm:text-4xl">{name}</h3>
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">
          {t(`projects.items.${project.id}.what`)}
        </p>

        {stack.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li key={tech} className="border border-line bg-ink px-2 py-1 font-display text-xs text-bone">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-7">
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={t('projects.viewDetailsFor', { name })}
            className="inline-flex h-12 w-full items-center justify-between border-2 border-line bg-ink px-4 font-display text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-mint hover:bg-mint hover:text-ink sm:w-auto sm:min-w-52"
          >
            {t('projects.viewDetails')}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const { t } = useTranslation()
  const name = t(`projects.items.${project.id}.name`)

  return (
    <article className="flex h-full flex-col overflow-hidden border-2 border-line bg-surface transition-colors hover:border-mint">
      <div className="relative aspect-video border-b-2 border-line bg-ink">
        <Image
          src={project.image}
          alt={t('projects.imageAlt', { name })}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <StatusBadge status={project.status} className="absolute left-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-[11px] font-bold uppercase tracking-widest text-amber">
          {t(`projects.items.${project.id}.kind`)}
        </p>
        <h3 className="mt-2 font-display text-2xl text-bone">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {t(`projects.items.${project.id}.what`)}
        </p>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={t('projects.viewDetailsFor', { name })}
            className="inline-flex h-11 w-full items-center justify-between border-2 border-line bg-ink px-4 font-display text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-mint hover:bg-mint hover:text-ink"
          >
            {t('projects.viewDetails')}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
