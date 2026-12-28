import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Contact } from '@/components/sections/contact'
import { resolveContactChannels, type ContactConfig } from '@/lib/contact'
import { renderWithI18n } from './test-utils'

const emptyConfig: ContactConfig = { email: '', github: '', linkedin: '', whatsapp: '' }

describe('resolveContactChannels', () => {
  it('leaves every channel pending when no value is configured', () => {
    const channels = resolveContactChannels(emptyConfig)

    expect(channels).toHaveLength(4)
    expect(channels.every((channel) => channel.href === null)).toBe(true)
  })

  it('builds a mailto link and external links from valid values', () => {
    const channels = resolveContactChannels({
      email: 'hola@yeilin.dev',
      github: 'https://github.com/yeilin',
      linkedin: 'https://www.linkedin.com/in/yeilin',
      whatsapp: 'https://wa.me/50688888888',
    })

    expect(channels.find((channel) => channel.id === 'email')).toEqual({
      id: 'email',
      href: 'mailto:hola@yeilin.dev',
      external: false,
    })
    expect(channels.find((channel) => channel.id === 'github')?.href).toBe('https://github.com/yeilin')
    expect(channels.find((channel) => channel.id === 'github')?.external).toBe(true)
    expect(channels.find((channel) => channel.id === 'linkedin')?.href).toBe(
      'https://www.linkedin.com/in/yeilin',
    )
  })

  it('rejects malformed emails and unsafe URL schemes', () => {
    const channels = resolveContactChannels({
      email: 'not-an-email',
      github: 'javascript:alert(1)',
      linkedin: 'https://www.linkedin.com/in/yeilin',
      whatsapp: 'data:text/html,<script>alert(1)</script>',
    })

    expect(channels.find((channel) => channel.id === 'email')?.href).toBeNull()
    expect(channels.find((channel) => channel.id === 'github')?.href).toBeNull()
    expect(channels.find((channel) => channel.id === 'whatsapp')?.href).toBeNull()
    expect(channels.find((channel) => channel.id === 'linkedin')?.href).not.toBeNull()
  })
})

describe('Contact', () => {
  it('renders a pending state instead of broken links when nothing is configured', () => {
    renderWithI18n(<Contact config={emptyConfig} />)

    expect(screen.getAllByText('Por confirmar')).toHaveLength(4)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('renders configured channels with safe link attributes', () => {
    renderWithI18n(
      <Contact
        config={{
          email: 'hola@yeilin.dev',
          github: 'https://github.com/yeilin',
          linkedin: 'https://www.linkedin.com/in/yeilin',
          whatsapp: '',
        }}
      />,
    )

    const github = screen.getByRole('link', { name: /GitHub/i })
    expect(github).toHaveAttribute('href', 'https://github.com/yeilin')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    const email = screen.getByRole('link', { name: /Correo/i })
    expect(email).toHaveAttribute('href', 'mailto:hola@yeilin.dev')
    expect(email).not.toHaveAttribute('target')

    expect(screen.getAllByText('Por confirmar')).toHaveLength(1)
  })

  it('renders English copy for the English locale', () => {
    renderWithI18n(<Contact config={emptyConfig} />, { locale: 'en' })

    expect(screen.getByRole('heading', { name: 'Next level?' })).toBeInTheDocument()
    expect(screen.getAllByText('To confirm')).toHaveLength(4)
  })
})
