import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProjectGallery } from '@/components/projects/project-gallery'
import { renderWithI18n } from './test-utils'

const images = ['/images/a.webp', '/images/b.webp', '/images/c.webp']

describe('ProjectGallery', () => {
  it('renders nothing when there are no screenshots', () => {
    const { container } = renderWithI18n(<ProjectGallery images={[]} name="SITEC" />)

    expect(container).toBeEmptyDOMElement()
  })

  it('shows the first screenshot and switches with the thumbnails', async () => {
    const user = userEvent.setup()
    renderWithI18n(<ProjectGallery images={images} name="SITEC" />)

    expect(screen.getByAltText('Captura 1 de 3 del proyecto SITEC')).toHaveAttribute('src', images[0])

    await user.click(screen.getByRole('button', { name: 'Ver captura 3 de 3' }))

    expect(screen.getByAltText('Captura 3 de 3 del proyecto SITEC')).toHaveAttribute('src', images[2])
    expect(screen.getByRole('button', { name: 'Ver captura 3 de 3' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('hides the thumbnails when there is a single screenshot', () => {
    renderWithI18n(<ProjectGallery images={[images[0]]} name="SITEC" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByAltText('Captura 1 de 1 del proyecto SITEC')).toBeInTheDocument()
  })
})
