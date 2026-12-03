import { render } from '@testing-library/react'
import * as L from 'leaflet'
import { MapContainer } from 'react-leaflet'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { geocodeAddress, Coordinate } from './OpenStreetMapWidgetUtils'
import { FitBounds } from './FitBounds'

function makeCoord(lat: number, lon: number): Coordinate {
  const marker = new MarkerWidget({ lat, lon })
  Page.create({ body: [new OpenStreetMapWidget({ markers: [marker] })] })
  return geocodeAddress(marker) as Coordinate
}

function renderFitBounds(
  coordinates: Coordinate[],
  skipNextFitRef: { current: boolean } = { current: false },
) {
  render(
    <MapContainer center={[0, 0]} zoom={2} style={{ height: 100, width: 100 }}>
      <FitBounds
        coordinates={coordinates}
        zoom={13}
        resizeTrigger={0}
        skipNextFitRef={skipNextFitRef}
      />
    </MapContainer>,
  )
  return skipNextFitRef
}

beforeEach(() => {
  // Runs the effect's rAF callback synchronously instead of on jsdom's real
  // ~16ms timer, so it can't fire after the test (and its map) is torn down.
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb(0)
    return 0
  })
})

afterEach(() => vi.restoreAllMocks())

describe('FitBounds', () => {
  it('centers on the single marker when there is only one', () => {
    const setView = vi.spyOn(L.Map.prototype, 'setView')
    renderFitBounds([makeCoord(49.14, 9.22)])

    expect(setView).toHaveBeenCalledWith([49.14, 9.22], 13)
  })

  it('fits the bounds of all markers when there is more than one', () => {
    const fitBounds = vi.spyOn(L.Map.prototype, 'fitBounds')
    renderFitBounds([makeCoord(49.14, 9.22), makeCoord(48.78, 9.18)])

    expect(fitBounds).toHaveBeenCalled()
    const [bounds, options] = fitBounds.mock.calls[0]!
    expect((bounds as L.LatLngBounds).contains([49.14, 9.22])).toBe(true)
    expect((bounds as L.LatLngBounds).contains([48.78, 9.18])).toBe(true)
    expect(options).toEqual({ padding: [50, 50] })
  })

  it('does nothing when there are no coordinates', () => {
    // MapContainer itself calls setView once on mount (for its own
    // center/zoom props), so only fitBounds is unambiguous evidence here.
    const fitBounds = vi.spyOn(L.Map.prototype, 'fitBounds')
    renderFitBounds([])

    expect(fitBounds).not.toHaveBeenCalled()
  })

  it('skips the fit once and resets the flag when skipNextFitRef is set', () => {
    const setView = vi.spyOn(L.Map.prototype, 'setView')
    const skipNextFitRef = { current: true }
    renderFitBounds([makeCoord(49.14, 9.22)], skipNextFitRef)

    expect(setView).not.toHaveBeenCalledWith([49.14, 9.22], 13)
    expect(skipNextFitRef.current).toBe(false)
  })
})
