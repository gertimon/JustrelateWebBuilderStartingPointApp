import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Loading } from './Loading'

describe('Loading', () => {
  it('renders a progressbar with a localized loading message', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('de')

    render(<Loading />)

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'title',
      'Daten werden geladen…',
    )
  })

  it('falls back to English for an unknown language', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('xx')

    render(<Loading />)

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'title',
      'Loading data…',
    )
  })

  it('merges a custom className with the default one', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('en')

    render(<Loading className="custom-class" />)

    expect(screen.getByRole('progressbar').className).toBe(
      'loading-placeholder custom-class',
    )
  })
})
