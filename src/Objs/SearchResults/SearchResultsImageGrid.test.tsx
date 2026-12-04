import { render, screen } from '@testing-library/react'
import { Image } from 'src/Objs/Image/ImageObjClass'
import { Video } from 'src/Objs/Video/VideoObjClass'
import { SearchResultsImageGrid } from './SearchResultsImageGrid'

afterEach(() => vi.restoreAllMocks())

describe('SearchResultsImageGrid', () => {
  it('renders an image result as a thumbnail link to its content URL', async () => {
    vi.spyOn(Image.prototype, 'get').mockImplementation(function (
      this: unknown,
      attribute: string,
    ) {
      if (attribute === 'blob') return true
      if (attribute === 'alternativeText') return 'Company logo'
      return null
    } as never)
    vi.spyOn(Image.prototype, 'contentUrl').mockReturnValue(
      'https://example.com/logo.png',
    )
    const result = Image.create({})

    const { container } = render(<SearchResultsImageGrid results={[result]} />)

    const link = await screen.findByRole('link', { name: 'Company logo' })
    expect(link).toHaveAttribute('href', 'https://example.com/logo.png')
    // The caption already labels the link, so the thumbnail is decorative.
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
  })

  it('renders a non-image result as a placeholder without a thumbnail', () => {
    vi.spyOn(Video.prototype, 'get').mockImplementation(function (
      this: unknown,
      attribute: string,
    ) {
      return attribute === 'blob' ? true : null
    } as never)
    vi.spyOn(Video.prototype, 'contentUrl').mockReturnValue(
      'https://example.com/clip.mp4',
    )
    vi.spyOn(Video.prototype, 'path').mockReturnValue('/media/clip')
    const result = Video.create({})

    const { container } = render(<SearchResultsImageGrid results={[result]} />)

    expect(
      container.querySelector('.search-results__grid-placeholder'),
    ).toBeInTheDocument()
    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: '/media/clip' })).toHaveAttribute(
      'href',
      'https://example.com/clip.mp4',
    )
  })
})
