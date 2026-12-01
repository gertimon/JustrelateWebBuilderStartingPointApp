import { render, screen } from '@testing-library/react'
import * as canonicalUrlModule from 'src/utils/canonicalUrl'
import { StagingBanner } from './StagingBanner'

describe('StagingBanner', () => {
  afterEach(() => vi.restoreAllMocks())

  it('renders nothing when no canonical URL is configured', () => {
    vi.spyOn(canonicalUrlModule, 'canonicalUrl').mockReturnValue('')

    render(<StagingBanner />)

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('renders nothing when the current origin matches the canonical URL', () => {
    vi.spyOn(canonicalUrlModule, 'canonicalUrl').mockReturnValue(
      window.location.origin,
    )

    render(<StagingBanner />)

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('renders a banner when the current origin differs from the canonical URL', () => {
    vi.spyOn(canonicalUrlModule, 'canonicalUrl').mockReturnValue(
      'https://live.example.com',
    )

    render(<StagingBanner />)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Test-/Staging-System',
    )
  })
})
