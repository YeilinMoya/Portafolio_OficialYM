'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from 'react-i18next'
import { useLocale } from '@/lib/i18n/use-locale'
import type { Locale } from '@/lib/i18n/settings'
import { site } from '@/lib/site'

const HUD_ITEMS = [
  { labelKey: 'hero.classLabel', valueKey: 'hero.classValue' },
  { labelKey: 'hero.levelLabel', valueKey: 'hero.levelValue' },
  { labelKey: 'hero.originLabel', valueKey: 'hero.originValue' },
] as const

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

const primaryCta =
  'inline-flex h-12 items-center justify-center gap-2 border-2 border-mint bg-mint px-5 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[4px_4px_0_0_var(--mint-dim)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--mint-dim)] active:translate-y-0 active:shadow-[2px_2px_0_0_var(--mint-dim)]'

const secondaryCta =
  'inline-flex h-12 items-center justify-center gap-2 border-2 border-line bg-surface px-5 font-display text-sm font-bold uppercase tracking-wider text-bone transition-colors hover:border-mint hover:text-mint'

export function Hero({ cv = site.cv }: { cv?: Record<Locale, string> }) {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const cvUrl = cv[locale]
  const reduceMotion = useReducedMotion()

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pixel-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? false : 'show'}
        >
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 border-2 border-line bg-surface px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-bone">
              <span aria-hidden="true" className="size-2 bg-amber motion-safe:animate-pulse" />
              {t('hero.available')}
            </span>
            <span className="inline-flex items-center gap-1.5 border-2 border-line bg-surface px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <MapPin aria-hidden="true" className="size-3.5 text-mint" />
              {t('hero.location')}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            id="hero-title"
            className="mt-7 font-display text-[clamp(3.25rem,9vw,5.75rem)] font-bold leading-[0.9] tracking-tight text-bone"
          >
            <span className="block">Yeilin</span>{' '}
            <span className="block text-mint">Moya</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 flex items-center gap-3 font-display text-lg text-amber sm:text-xl"
          >
            <span aria-hidden="true" className="hidden h-0.5 w-8 bg-amber sm:block" />
            {t('hero.role')}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
          >
            {t('hero.tagline')}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
            <a href="#proyectos" className={primaryCta}>
              {t('hero.ctaProjects')}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a href="#contacto" className={secondaryCta}>
              {t('hero.ctaContact')}
            </a>
            {cvUrl ? (
              <a href={cvUrl} download className={secondaryCta}>
                <Download aria-hidden="true" className="size-4" />
                {t('hero.ctaCv')}
              </a>
            ) : null}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
          className="relative"
        >
          <div className="relative border-2 border-line bg-surface shadow-[8px_8px_0_0_var(--mint)]">
            <div className="flex items-center justify-between border-b-2 border-line bg-ink px-3 py-2 font-display text-[11px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2 text-mint">
                <span aria-hidden="true" className="size-2 bg-amber" />
                {t('hero.player')}
              </span>
              <span className="text-muted-foreground">{t('hero.timezone')}</span>
            </div>

            <div className="relative">
              <Image
                src="/images/hero-scene.webp"
                alt={t('hero.imageAlt')}
                width={1152}
                height={864}
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="block h-auto w-full"
              />
              <div aria-hidden="true" className="crt-lines pointer-events-none absolute inset-0 opacity-50" />
            </div>

            <dl className="grid grid-cols-3 divide-x-2 divide-line border-t-2 border-line">
              {HUD_ITEMS.map((hudItem) => (
                <div key={hudItem.labelKey} className="px-3 py-2.5">
                  <dt className="font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {t(hudItem.labelKey)}
                  </dt>
                  <dd className="mt-0.5 font-display text-sm text-bone">{t(hudItem.valueKey)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <span aria-hidden="true" className="absolute -left-3 -top-3 size-6 border-l-2 border-t-2 border-amber" />
          <span
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 size-6 border-b-2 border-r-2 border-amber"
          />
        </motion.div>
      </div>
    </section>
  )
}
