import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { Coordinate, geocodeAddress } from './OpenStreetMapWidgetUtils'
import { MarkerPopup } from './MarkerPopup'

function makeCoord(attributes: Record<string, unknown>): Coordinate {
  const marker = new MarkerWidget({ lat: 1, lon: 1, ...attributes })
  const osmWidget = new OpenStreetMapWidget({ markers: [marker] })
  Page.create({ body: [osmWidget] })
  return geocodeAddress(marker) as Coordinate
}

afterEach(() => vi.restoreAllMocks())

describe('MarkerPopup', () => {
  it('shows the headline, falling back to the address when there is none', () => {
    render(<MarkerPopup coord={makeCoord({ address: 'Heilbronn, Germany' })} />)

    expect(
      screen.getByRole('heading', { name: 'Heilbronn, Germany' }),
    ).toBeInTheDocument()
  })

  it('prefers the headline over the address when both are set', () => {
    render(
      <MarkerPopup
        coord={makeCoord({ address: 'Heilbronn, Germany', headline: 'Office' })}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Office' })).toBeInTheDocument()
  })

  it('renders the content as HTML', () => {
    render(
      <MarkerPopup
        coord={makeCoord({ address: 'A', content: '<p>Open 9-5</p>' })}
      />,
    )

    expect(screen.getByText('Open 9-5').tagName).toBe('P')
  })

  it('renders a link when one is set', () => {
    vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/office')
    const link = new Scrivito.Link({
      url: 'https://example.com/office',
      title: 'Visit us',
    })
    const marker = new MarkerWidget({ address: 'A', lat: 1, lon: 1, link })
    const osmWidget = new OpenStreetMapWidget({ markers: [marker] })
    Page.create({ body: [osmWidget] })

    render(<MarkerPopup coord={geocodeAddress(marker) as Coordinate} />)

    const linkElement = screen.getByRole('link', { name: 'Visit us' })
    expect(linkElement).toHaveAttribute('href', 'https://example.com/office')
    expect(linkElement).toHaveClass('bg-primary')
  })

  it('renders no link when none is set', () => {
    render(<MarkerPopup coord={makeCoord({ address: 'A' })} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
