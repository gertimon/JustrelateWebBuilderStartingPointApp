import { render, screen } from '@testing-library/react'
import { ImageTag } from './ImageTag'

describe('ImageTag', () => {
  it('renders no badge when usesAi is not set', () => {
    render(<ImageTag alt="Mountains at sunset" />)

    expect(screen.queryByRole('img', { name: /using ai/i })).toBeNull()
  })

  it('renders no badge when usesAi is "no"', () => {
    render(<ImageTag alt="Mountains at sunset" usesAi="no" />)

    expect(screen.queryByRole('img', { name: /using ai/i })).toBeNull()
  })

  it('shows a badge for AI-generated images', () => {
    render(<ImageTag alt="Mountains at sunset" usesAi="generated" />)

    expect(
      screen.getByRole('img', { name: 'Generated using AI' }),
    ).toBeInTheDocument()
  })

  it('shows a badge for AI-modified images', () => {
    render(<ImageTag alt="Mountains at sunset" usesAi="modified" />)

    expect(
      screen.getByRole('img', { name: 'Modified using AI' }),
    ).toBeInTheDocument()
  })
})
