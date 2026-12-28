'use client'

import { ArrowUpRight, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { resolveContactChannels, type ContactChannelId, type ContactConfig } from '@/lib/contact'
import { site } from '@/lib/site'
import { socialIconPaths } from '@/lib/social-icons'
import { Reveal } from '@/components/ui/reveal'

const channelIcons: Record<ContactChannelId, ReactNode> = {
  email: <Mail aria-hidden="true" className="size-5 shrink-0" />,
  github: <BrandGlyph path={socialIconPaths.github} />,
  linkedin: (
    <span
      aria-hidden="true"
      className="flex size-5 shrink-0 items-center justify-center border-[1.5px] border-current font-display text-[10px] font-bold leading-none"
    >
      in
    </span>
  ),
  whatsapp: <BrandGlyph path={socialIconPaths.whatsapp} />,
}

export function Contact({ config = site }: { config?: ContactConfig }) {
  const { t } = useTranslation()
  const channels = resolveContactChannels(config)

  return (
    <section id="contacto" aria-labelledby="contact-title" className="pb-20 pt-4 sm:pb-24 sm:pt-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden border-2 border-line bg-surface p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pixel-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-mint">
                  <span aria-hidden="true" className="size-2 bg-mint" />
                  {t('contact.eyebrow')}
                </p>
                <h2
                  id="contact-title"
                  className="mt-4 font-display text-4xl leading-[1.05] text-bone sm:text-5xl"
                >
                  {t('contact.title')}
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                  {t('contact.description')}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 border-2 border-line bg-ink px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-amber">
                  <span aria-hidden="true" className="size-2 bg-amber motion-safe:animate-pulse" />
                  {t('contact.available')}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {channels.map((channel) => {
                  const label = t(`contact.channels.${channel.id}`)

                  return (
                    <li key={channel.id}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={channel.external ? 'noopener noreferrer' : undefined}
                          className="group flex items-center gap-3.5 border-2 border-line bg-ink px-4 py-3.5 text-bone transition-colors hover:border-mint hover:text-mint"
                        >
                          {channelIcons[channel.id]}
                          <span className="font-display text-sm font-bold uppercase tracking-wider">{label}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint"
                          />
                          {channel.external ? (
                            <span className="sr-only">({t('a11y.newTab')})</span>
                          ) : null}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3.5 border-2 border-dashed border-line px-4 py-3.5 text-muted-foreground">
                          {channelIcons[channel.id]}
                          <span className="font-display text-sm font-bold uppercase tracking-wider">{label}</span>
                          <span className="ml-auto border border-line px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest">
                            {t('contact.pending')}
                          </span>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function BrandGlyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0" fill="currentColor">
      <path d={path} />
    </svg>
  )
}
