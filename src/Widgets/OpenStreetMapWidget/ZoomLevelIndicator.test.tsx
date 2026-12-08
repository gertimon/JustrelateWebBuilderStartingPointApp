import { act, render } from '@testing-library/react'
import * as L from 'leaflet'
import { MapContainer } from 'react-leaflet'
import { ZoomLevelIndicator } from './ZoomLevelIndicator'

function renderInMap(zoom: number, minZoom = 0, maxZoom = 10) {
  let map: L.Map | null = null

  const { container } = render(
    <MapContainer
      center={[0, 0]}
      zoom={zoom}
      minZoom={minZoom}
      maxZoom={maxZoom}
      style={{ height: 100, width: 100 }}
      ref={(instance) => {
        map = instance
      }}
    >
      <ZoomLevelIndicator />
    </MapContainer>,
  )

  function fill() {
    return container.querySelector(
      '.openstreetmap-widget-zoom__fill',
    ) as HTMLElement
  }

  return { fill, getMap: () => map as L.Map }
}

describe('ZoomLevelIndicator', () => {
  it('fills proportionally to the current zoom level between min and max zoom', () => {
    const { fill } = renderInMap(5)

    expect(fill().style.width).toBe('50%')
  })

  it('is empty at the minimum zoom and full at the maximum zoom', () => {
    expect(renderInMap(0).fill().style.width).toBe('0%')
    expect(renderInMap(10).fill().style.width).toBe('100%')
  })

  it('updates when the map is zoomed', () => {
    const { fill, getMap } = renderInMap(0)
    expect(fill().style.width).toBe('0%')

    act(() => getMap().setZoom(10))

    expect(fill().style.width).toBe('100%')
  })

  it('updates once the max zoom becomes known after mount, even without a zoom level change', () => {
    // No maxZoom prop here: without a tile layer or an explicit maxZoom
    // option, the map's max zoom is unknown (Infinity) at first render —
    // the same situation as a map with no marker to fit bounds to, where no
    // 'zoom' event ever fires to pick up the tile layer's max zoom.
    let map: L.Map | null = null
    const { container } = render(
      <MapContainer
        center={[0, 0]}
        zoom={5}
        minZoom={0}
        style={{ height: 100, width: 100 }}
        ref={(instance) => {
          map = instance
        }}
      >
        <ZoomLevelIndicator />
      </MapContainer>,
    )
    const fill = () =>
      container.querySelector('.openstreetmap-widget-zoom__fill') as HTMLElement

    expect(fill().style.width).toBe('0%')

    act(() => map?.setMaxZoom(10))

    expect(fill().style.width).toBe('50%')
  })
})
