import { renderHook } from '@testing-library/react'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import {
  filterValidCoordinates,
  geocodeAddress,
  getMarkerKeys,
  useMarkerCoordinates,
} from './OpenStreetMapWidgetUtils'

function makeMarker(attributes: Record<string, unknown>) {
  const marker = new MarkerWidget(attributes)
  const osmWidget = new OpenStreetMapWidget({ markers: [marker] })
  Page.create({ body: [osmWidget] })
  return marker
}

describe('geocodeAddress', () => {
  it('reads lat/lon/address/headline/color off the marker', () => {
    const marker = makeMarker({
      address: 'Heilbronn, Germany',
      lat: 49.14,
      lon: 9.22,
      headline: 'Heilbronn Office',
      color: 'secondary',
    })

    expect(geocodeAddress(marker)).toEqual({
      lat: 49.14,
      lon: 9.22,
      address: 'Heilbronn, Germany',
      headline: 'Heilbronn Office',
      color: 'secondary',
      markerWidget: marker,
    })
  })

  it('falls back to headline undefined and color primary when unset', () => {
    const marker = makeMarker({ address: 'Somewhere', lat: 1, lon: 2 })

    const coord = geocodeAddress(marker)

    expect(coord.headline).toBeUndefined()
    expect(coord.color).toBe('primary')
  })
})

describe('getMarkerKeys', () => {
  it('changes when a relevant marker attribute changes', () => {
    const markerA = makeMarker({
      address: 'A',
      lat: 1,
      lon: 1,
      color: 'primary',
    })
    const markerB = makeMarker({
      address: 'B',
      lat: 2,
      lon: 2,
      color: 'success',
    })

    const before = getMarkerKeys([markerA, markerB])

    markerB.update({ color: 'danger' })

    const after = getMarkerKeys([markerA, markerB])

    expect(before).not.toEqual(after)
  })

  it('stays equal when nothing relevant changed', () => {
    const marker = makeMarker({
      address: 'A',
      lat: 1,
      lon: 1,
      color: 'primary',
    })

    expect(getMarkerKeys([marker])).toEqual(getMarkerKeys([marker]))
  })
})

describe('filterValidCoordinates', () => {
  it('drops coordinates with missing or NaN lat/lon', () => {
    const marker = makeMarker({ address: 'A', lat: 1, lon: 2 })
    const valid = geocodeAddress(marker)
    const missingLat = { ...valid, lat: undefined as unknown as number }
    const nanLon = { ...valid, lon: NaN }

    expect(filterValidCoordinates([valid, missingLat, nanLon])).toEqual([valid])
  })
})

describe('useMarkerCoordinates', () => {
  it('resolves coordinates for the given markers', () => {
    const marker = makeMarker({
      address: 'Heilbronn, Germany',
      lat: 49.14,
      lon: 9.22,
    })

    const { result } = renderHook(() =>
      useMarkerCoordinates([marker], getMarkerKeys([marker])),
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0]?.address).toBe('Heilbronn, Germany')
  })
})
