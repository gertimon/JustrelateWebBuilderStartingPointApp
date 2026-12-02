import { render, screen } from '@testing-library/react'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { OpenStreetMapWidgetComponent } from './OpenStreetMapWidgetComponent'

function makeWidget(markers: InstanceType<typeof MarkerWidget>[] = []) {
  const widget = new OpenStreetMapWidget({ markers })
  Page.create({ body: [widget] })
  return widget
}

afterEach(() => vi.restoreAllMocks())

describe('OpenStreetMapWidgetComponent', () => {
  it('renders a screen-reader-only list of the marker locations', () => {
    const marker = new MarkerWidget({
      address: 'Heilbronn, Germany',
      lat: 49.14,
      lon: 9.22,
      headline: 'Heilbronn Office',
    })
    const widget = makeWidget([marker])

    render(<OpenStreetMapWidgetComponent widget={widget} />)

    const list = screen.getByRole('list', { name: 'Locations on the map' })
    expect(list).toHaveTextContent('Heilbronn Office')
  })

  it('uses the German marker-list label for German content', () => {
    const marker = new MarkerWidget({ address: 'A', lat: 1, lon: 1 })
    const widget = makeWidget([marker])
    vi.spyOn(Page.prototype, 'language').mockReturnValue('de')

    render(<OpenStreetMapWidgetComponent widget={widget} />)

    expect(
      screen.getByRole('list', { name: 'Standorte auf der Karte' }),
    ).toBeInTheDocument()
  })

  it('renders the map region', () => {
    const widget = makeWidget()

    render(<OpenStreetMapWidgetComponent widget={widget} />)

    expect(screen.getByRole('region', { name: 'Map' })).toBeInTheDocument()
  })
})
