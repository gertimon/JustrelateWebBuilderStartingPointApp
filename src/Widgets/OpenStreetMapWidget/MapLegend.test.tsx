import { fireEvent, render, screen } from '@testing-library/react'
import { Page } from 'src/Objs/Page/PageObjClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { MapLegend } from './MapLegend'

function makeWidget(attributes: Record<string, unknown> = {}) {
  const widget = new OpenStreetMapWidget(attributes)
  Page.create({ body: [widget] })
  return widget
}

afterEach(() => vi.restoreAllMocks())

describe('MapLegend', () => {
  it('renders nothing when no legend text is set', () => {
    const { container } = render(<MapLegend widget={makeWidget()} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('lists only the colors that have legend text, with an English toggle', () => {
    const widget = makeWidget({
      legendPrimary: 'Headquarters',
      legendDanger: 'Closed',
    })

    render(<MapLegend widget={widget} />)

    expect(screen.getByText('Legend')).toBeInTheDocument()
    expect(screen.getByText('Headquarters')).toBeInTheDocument()
    expect(screen.getByText('Closed')).toBeInTheDocument()
    expect(screen.queryByText('Legende')).not.toBeInTheDocument()
  })

  it('uses the German toggle label for German content', () => {
    vi.spyOn(Page.prototype, 'language').mockReturnValue('de')
    const widget = makeWidget({ legendSuccess: 'Geöffnet' })

    render(<MapLegend widget={widget} />)

    expect(screen.getByText('Legende')).toBeInTheDocument()
  })

  it('toggles the list open and closed', () => {
    const widget = makeWidget({ legendPrimary: 'Headquarters' })

    render(<MapLegend widget={widget} />)

    const toggle = screen.getByRole('button', { name: 'Legend' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
