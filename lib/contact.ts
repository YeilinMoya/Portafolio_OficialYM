import type { SiteConfig } from './site'
import { toMailtoUrl, toSafeExternalUrl } from './url'

export const contactChannelIds = ['email', 'github', 'linkedin', 'whatsapp'] as const

export type ContactChannelId = (typeof contactChannelIds)[number]

export type ContactChannel = {
  id: ContactChannelId
  href: string | null
  external: boolean
}

export type ContactConfig = Pick<SiteConfig, ContactChannelId>

export function resolveContactChannels(config: ContactConfig): ContactChannel[] {
  return [
    { id: 'email', href: toMailtoUrl(config.email), external: false },
    { id: 'github', href: toSafeExternalUrl(config.github), external: true },
    { id: 'linkedin', href: toSafeExternalUrl(config.linkedin), external: true },
    { id: 'whatsapp', href: toSafeExternalUrl(config.whatsapp), external: true },
  ]
}
