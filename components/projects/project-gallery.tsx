'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

type ProjectGalleryProps = {
  images: string[]
  name: string
}

export function ProjectGallery({ images, name }: ProjectGalleryProps) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(0)

  if (images.length === 0) {
    return null
  }

  const index = Math.min(selected, images.length - 1)
  const total = images.length

  return (
    <div className="grid gap-3">
      <div className="relative aspect-video border-2 border-line bg-ink">
        <Image
          src={images[index]}
          alt={t('projects.gallery.alt', { name, index: index + 1, total })}
          fill
          sizes="(min-width: 640px) 520px, 100vw"
          className="object-contain"
        />
      </div>

      {total > 1 ? (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, position) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                aria-label={t('projects.gallery.show', { index: position + 1, total })}
                aria-pressed={position === index}
                onClick={() => setSelected(position)}
                className={`relative block h-14 w-24 border-2 bg-ink transition-colors ${
                  position === index ? 'border-mint' : 'border-line hover:border-bone'
                }`}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
