import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '@/components/sections/hero'
import { renderWithI18n } from './test-utils'

const noCv = { es: '', en: '' }

describe('Hero', () => {
  it('presents the name, role, availability and main actions', () => {
    renderWithI18n(<Hero cv={noCv} />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Yeilin Moya')
    expect(screen.getByText('Desarrolladora Full Stack Junior')).toBeInTheDocument()
    expect(screen.getByText('Disponible para trabajar')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver proyectos/i })).toHaveAttribute('href', '#proyectos')
    expect(screen.getByRole('link', { name: /Hablemos/i })).toHaveAttribute('href', '#contacto')
    expect(screen.queryByRole('link', { name: /Descargar CV/i })).not.toBeInTheDocument()
  })

  it('shows the CV download link once a CV url is configured', () => {
    renderWithI18n(<Hero cv={{ es: '/cv-es.pdf', en: '/cv-en.pdf' }} />)

    expect(screen.getByRole('link', { name: /Descargar CV/i })).toHaveAttribute('href', '/cv-es.pdf')
  })

  it('links the CV that matches the site language', () => {
    renderWithI18n(<Hero cv={{ es: '/cv-es.pdf', en: '/cv-en.pdf' }} />, { locale: 'en' })

    expect(screen.getByRole('link', { name: /Download CV/i })).toHaveAttribute('href', '/cv-en.pdf')
  })

  it('renders English copy for the English locale', () => {
    renderWithI18n(<Hero cv={noCv} />, { locale: 'en' })

    expect(screen.getByText('Junior Full Stack Developer')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View projects/i })).toBeInTheDocument()
  })
})
