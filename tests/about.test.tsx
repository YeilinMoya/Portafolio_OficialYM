import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { About } from '@/components/sections/about'
import { renderWithI18n } from './test-utils'

describe('About dialogue', () => {
  it('steps through the three lines and offers a link to the contact section at the end', async () => {
    const user = userEvent.setup()
    renderWithI18n(<About />)

    expect(screen.getByRole('button', { name: /Siguiente/i })).toBeInTheDocument()

    // First click completes line 1, second click moves to line 2.
    await user.click(screen.getByRole('button', { name: /Siguiente/i }))
    expect(screen.getAllByText(/Soy bachiller en Ingeniería en Sistemas de Información/).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: /Siguiente/i }))
    await user.click(screen.getByRole('button', { name: /Siguiente/i }))
    expect(screen.getAllByText(/Me gusta construir cosas que la gente usa de verdad/).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: /Siguiente/i }))
    await user.click(screen.getByRole('button', { name: /Siguiente/i }))

    const contactLink = screen.getByRole('link', { name: /Ir a contacto/i })
    expect(contactLink).toHaveAttribute('href', '#contacto')
    expect(screen.queryByRole('button', { name: /Siguiente/i })).not.toBeInTheDocument()
  })

  it('renders the English dialogue', () => {
    renderWithI18n(<About />, { locale: 'en' })

    expect(screen.getByRole('heading', { name: 'The person behind the screen' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Next/i })).toBeInTheDocument()
  })
})
