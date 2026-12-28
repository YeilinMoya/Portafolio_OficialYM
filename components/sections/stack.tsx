'use client'

import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { inventorySlots, techStack } from '@/lib/content'
import { techIconPaths } from '@/lib/tech-icons'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'

const emptySlots = Math.max(inventorySlots - techStack.length, 0)

export function StackSection() {
  const { t } = useTranslation()

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-y-2 border-line bg-ink py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="stack-title"
            eyebrow={t('stack.eyebrow')}
            title={t('stack.title')}
            description={t('stack.description')}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="border-2 border-line bg-background">
            <div className="flex items-center justify-between border-b-2 border-line px-4 py-3">
              <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-bone">
                <span aria-hidden="true" className="size-2 bg-mint" />
                {t('stack.inventory')}
              </span>
              <span className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {t('stack.slots', { used: techStack.length, total: inventorySlots })}
              </span>
            </div>

            <ul className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-4 sm:gap-4 sm:p-4">
              {techStack.map((tech) => (
                <li
                  key={tech.id}
                  className="group flex flex-col items-center justify-center gap-3 border-2 border-line bg-surface px-3 py-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-mint hover:shadow-[4px_4px_0_0_var(--mint-dim)]"
                >
                  <span className="text-bone transition-colors group-hover:text-mint"><BrandGlyph path={techIconPaths[tech.id]} /></span>
                  <span>
                    <span className="block font-display text-lg leading-tight text-bone">{tech.name}</span>
                    <span className="mt-1 block font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      {t(`stack.categories.${tech.category}`)}
                    </span>
                  </span>
                </li>
              ))}

              {Array.from({ length: emptySlots }, (_, index) => (
                <li
                  key={`empty-${index}`}
                  aria-hidden="true"
                  className="flex min-h-36 flex-col items-center justify-center gap-2 border-2 border-dashed border-line px-3 py-6 text-muted-foreground/70"
                >
                  <Plus className="size-6" strokeWidth={1.5} />
                  <span className="font-display text-[10px] font-bold uppercase tracking-widest">
                    {t('stack.emptySlot')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function BrandGlyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-10" fill="currentColor">
      <path d={path} />
    </svg>
  )
}
