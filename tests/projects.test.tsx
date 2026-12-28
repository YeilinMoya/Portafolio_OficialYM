import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Projects } from '@/components/sections/projects'
import { renderWithI18n } from './test-utils'

async function openProject(name: string) {
  const user = userEvent.setup()
  renderWithI18n(<Projects />)
  await user.click(screen.getByRole('button', { name: `Ver ficha de ${name}` }))
  return { user, dialog: await screen.findByRole('dialog') }
}

describe('Projects', () => {
  it('renders all four projects with their status', () => {
    renderWithI18n(<Projects />)

    expect(screen.getByRole('heading', { level: 3, name: 'Souvenir Control' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Martha Massage' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'SITEC' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'MUDECOOP' })).toBeInTheDocument()
    expect(screen.getByText('En uso real')).toBeInTheDocument()
    expect(screen.getByText('Trabajo de graduación')).toBeInTheDocument()
    expect(screen.getByText('Pasantía')).toBeInTheDocument()
  })

  it('opens a project dialog with the confirmed details and closes it with Escape', async () => {
    const { user, dialog } = await openProject('SITEC')

    expect(within(dialog).getByRole('heading', { name: 'SITEC' })).toBeInTheDocument()
    expect(within(dialog).getByText('Mi rol')).toBeInTheDocument()
    expect(
      within(dialog).getByText('Full stack y módulo de machine learning, en equipo.'),
    ).toBeInTheDocument()
    expect(within(dialog).getByText('Python')).toBeInTheDocument()

    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(document.querySelector('[role="presentation"]')).toBeNull()
      expect(document.querySelector('[data-ending-style]')).toBeNull()
    })
  })

  it('shows role and result for Souvenir Control without links or raw keys', async () => {
    const { dialog } = await openProject('Souvenir Control')

    expect(within(dialog).getByText('Mi rol')).toBeInTheDocument()
    expect(within(dialog).getByText('Resultado')).toBeInTheDocument()
    expect(within(dialog).queryByText('Enlaces')).not.toBeInTheDocument()
    expect(within(dialog).queryByText('Ficha ampliada en preparación.')).not.toBeInTheDocument()
    expect(within(dialog).queryByText(/projects\.items/)).not.toBeInTheDocument()
  })

  it('hides empty fields such as the result of SITEC', async () => {
    const { dialog } = await openProject('SITEC')

    expect(within(dialog).queryByText('Resultado')).not.toBeInTheDocument()
  })

  it('links the live sites of Martha Massage and MUDECOOP', async () => {
    const martha = await openProject('Martha Massage')
    expect(within(martha.dialog).getByRole('link', { name: /Sitio en vivo/ })).toHaveAttribute(
      'href',
      'https://marthamassage.com/',
    )
  })

  it('links the MUDECOOP site and describes it as an internship', async () => {
    const { dialog } = await openProject('MUDECOOP')

    expect(within(dialog).getByText('Pasantía · Restaurante')).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Sitio en vivo/ })).toHaveAttribute(
      'href',
      'https://restaurante-manzanillo.vercel.app/',
    )
  })

  it('renders localized project copy in English', () => {
    renderWithI18n(<Projects />, { locale: 'en' })

    expect(screen.getByRole('heading', { name: 'Software people already use' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View details for Souvenir Control' })).toBeInTheDocument()
  })
})
