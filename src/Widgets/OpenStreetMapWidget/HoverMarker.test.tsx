import { act, fireEvent, render } from '@testing-library/react'
import { MapContainer } from 'react-leaflet'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { geocodeAddress, Coordinate } from './OpenStreetMapWidgetUtils'
import { HoverMarker } from './HoverMarker'

function makeCoord(attributes: Record<string, unknown> = {}): Coordinate {
  const marker = new MarkerWidget({ lat: 49.14, lon: 9.22, ...attributes })
  Page.create({ body: [new OpenStreetMapWidget({ markers: [marker] })] })
  return geocodeAddress(marker) as Coordinate
}

function renderMarker(props: Partial<Parameters<typeof HoverMarker>[0]> = {}) {
  const { container } = render(
    <MapContainer center={[0, 0]} zoom={2} style={{ height: 100, width: 100 }}>
      <HoverMarker coord={makeCoord()} {...props} />
    </MapContainer>,
  )
  const icon = container.querySelector('.custom-marker-icon') as HTMLElement
  return { container, icon }
}

describe('HoverMarker', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('opens the popup on hover and closes it shortly after the mouse leaves', () => {
    const { container, icon } = renderMarker()

    fireEvent.mouseOver(icon)
    expect(container.querySelector('.leaflet-popup')).not.toBeNull()

    fireEvent.mouseOut(icon)
    act(() => vi.advanceTimersByTime(200))
    expect(container.querySelector('.leaflet-popup')).toBeNull()
  })

  it('keeps the popup open if the marker is hovered again before the close delay elapses', () => {
    const { container, icon } = renderMarker()

    fireEvent.mouseOver(icon)
    fireEvent.mouseOut(icon)
    act(() => vi.advanceTimersByTime(100))
    fireEvent.mouseOver(icon)
    act(() => vi.advanceTimersByTime(200))

    expect(container.querySelector('.leaflet-popup')).not.toBeNull()
  })

  it('keeps the popup open while the pointer is over the popup itself', () => {
    const { container, icon } = renderMarker()

    fireEvent.mouseOver(icon)
    const popup = container.querySelector('.leaflet-popup') as HTMLElement
    fireEvent.mouseOut(icon)
    fireEvent.mouseEnter(popup)
    act(() => vi.advanceTimersByTime(200))

    expect(container.querySelector('.leaflet-popup')).not.toBeNull()

    fireEvent.mouseLeave(popup)
    act(() => vi.advanceTimersByTime(200))

    expect(container.querySelector('.leaflet-popup')).toBeNull()
  })

  it('does not bind hover handlers while draggable, so no popup appears', () => {
    const { container, icon } = renderMarker({ draggable: true })

    fireEvent.mouseOver(icon)

    expect(container.querySelector('.leaflet-popup')).toBeNull()
  })
})
