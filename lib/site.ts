import type { Locale } from '@/lib/i18n/settings'

export type SiteConfig = {
  name: string
  email: string
  github: string
  linkedin: string
  whatsapp: string
  // One CV per site language; an empty string hides the download button for that language.
  cv: Record<Locale, string>
  siteUrl: string
}

// Empty contacts render as "pending" in the UI, so a channel is only shown once it has a value.
export const site: SiteConfig = {
  name: 'Yeilin Moya',
  email: 'yeilinmoyaa@gmail.com',
  github: 'https://github.com/YeilinMoya',
  linkedin: 'https://www.linkedin.com/in/yeilin-moya-449b82413/',
  whatsapp: 'https://wa.me/50686164902',
  cv: { es: '/cv-yeilin-moya-es.pdf', en: '/cv-yeilin-moya-en.pdf' },
  siteUrl: 'https://portafoliooficialym.vercel.app/',
}
