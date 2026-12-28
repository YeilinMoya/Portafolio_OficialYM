'use client'

import { MapPin, Target } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from 'react-i18next'
import { DialogueBox } from '@/components/ui/dialogue-box'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'

export function About() {
  const { t } = useTranslation()
  const facts = [
    { icon: MapPin, label: t('about.facts.locationLabel'), value: t('about.facts.locationValue') },
    { icon: Target, label: t('about.facts.lookingLabel'), value: t('about.facts.lookingValue') },
  ]

  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <Reveal>
          <figure className="border-2 border-line bg-surface shadow-[8px_8px_0_0_var(--mint-dim)]">
            <div className="flex items-center gap-2 border-b-2 border-line bg-ink px-3 py-2 font-display text-[11px] font-bold uppercase tracking-widest text-mint">
              <span aria-hidden="true" className="size-2 bg-amber" />
              {t('about.portraitBadge')}
            </div>
            <Image
              src="/images/about-avatar.webp"
              alt={t('about.portraitAlt')}
              width={720}
              height={720}
              sizes="(min-width: 1024px) 320px, 100vw"
              className="block aspect-square w-full object-cover"
            />
          </figure>

          <ul className="mt-4 flex flex-col gap-2.5">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="flex items-center gap-3 border-2 border-line bg-surface px-3.5 py-3"
              >
                <fact.icon aria-hidden="true" className="size-4 shrink-0 text-mint" />
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  {fact.label}
                </span>
                <span className="ml-auto text-right font-display text-sm text-bone">{fact.value}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t('about.eyebrow')} title={t('about.title')} />
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <DialogueBox />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
