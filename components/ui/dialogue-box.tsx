'use client'

import { useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const TYPE_SPEED_MS = 14

const actionButton =
  'inline-flex items-center gap-1.5 border-2 border-ink bg-ink px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-bone transition-colors hover:bg-mint hover:text-ink'

export function DialogueBox() {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion() === true
  const lines = t('about.dialogue', { returnObjects: true }) as string[]
  const [index, setIndex] = useState(0)
  const [typedCount, setTypedCount] = useState(0)

  const safeIndex = Math.min(index, Math.max(lines.length - 1, 0))
  const current = lines[safeIndex] ?? ''
  const isLastLine = safeIndex === lines.length - 1
  const lineComplete = typedCount >= current.length

  useEffect(() => {
    const total = current.length

    if (reduceMotion) {
      setTypedCount(total)
      return
    }

    setTypedCount(0)
    const interval = window.setInterval(() => {
      setTypedCount((count) => {
        if (count + 1 >= total) {
          window.clearInterval(interval)
          return total
        }
        return count + 1
      })
    }, TYPE_SPEED_MS)

    return () => window.clearInterval(interval)
  }, [current, reduceMotion])

  const advance = () => {
    if (!lineComplete) {
      setTypedCount(current.length)
      return
    }

    if (!isLastLine) {
      setIndex((value) => Math.min(value + 1, lines.length - 1))
    }
  }

  return (
    <div>
      <div className="ml-5 inline-flex items-center border-2 border-b-0 border-ink bg-mint px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink">
        {t('about.speaker')}
      </div>

      <div
        onClick={advance}
        className="relative cursor-pointer border-2 border-ink bg-bone p-6 pt-7 text-ink shadow-[8px_8px_0_0_var(--mint)] before:pointer-events-none before:absolute before:inset-1.5 before:border-2 before:border-ink/10 sm:p-8"
      >
        <p
          aria-live="polite"
          className="relative min-h-[9rem] text-lg leading-relaxed text-pretty sm:min-h-[6.75rem] sm:text-xl lg:min-h-[6rem]"
        >
          <span className="sr-only">{current}</span>
          <span aria-hidden="true">{current.slice(0, typedCount)}</span>
          <span
            aria-hidden="true"
            className={`ml-0.5 inline-block h-[1.1em] w-[0.5em] translate-y-[0.18em] bg-ink ${
              lineComplete ? 'motion-safe:animate-pulse' : ''
            }`}
          />
        </p>

        <div className="relative mt-5 flex items-center justify-between gap-4 border-t-2 border-ink/15 pt-4">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {lines.map((_, lineIndex) => (
              <span
                key={lineIndex}
                className={`size-2.5 border border-ink ${lineIndex <= safeIndex ? 'bg-ink' : 'bg-transparent'}`}
              />
            ))}
          </div>

          {isLastLine && lineComplete ? (
            <a href="#contacto" onClick={(event) => event.stopPropagation()} className={actionButton}>
              {t('about.contactCta')}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                advance()
              }}
              className={actionButton}
            >
              {t('about.next')}
              <ChevronDown
                aria-hidden="true"
                className={`size-4 ${lineComplete ? 'motion-safe:animate-bounce' : ''}`}
              />
            </button>
          )}
        </div>

        <span className="sr-only">{t('about.progress', { current: safeIndex + 1, total: lines.length })}</span>
      </div>

      <p className="mt-3 font-display text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        {t('about.clickHint')}
      </p>
    </div>
  )
}
