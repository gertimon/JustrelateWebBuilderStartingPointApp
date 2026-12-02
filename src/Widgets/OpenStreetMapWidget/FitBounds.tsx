import { useEffect, type RefObject } from 'react'
import * as L from 'leaflet'
import { useMap } from 'react-leaflet'
import { Coordinate } from './OpenStreetMapWidgetUtils'

type Props = {
  coordinates: Coordinate[]
  zoom: number
  resizeTrigger: number
  skipNextFitRef: RefObject<boolean>
}

export function FitBounds({
  coordinates,
  zoom,
  resizeTrigger,
  skipNextFitRef,
}: Props) {
  const map = useMap()

  useEffect(() => {
    if (!coordinates.length) return

    // Dragging a marker updates its lat/lon, which changes `coordinates` and
    // would otherwise re-run the fit below, snapping the view/zoom back to
    // whatever fits all markers right as the user let go of the one they
    // just positioned by hand.
    if (skipNextFitRef.current) {
      skipNextFitRef.current = false
      return
    }

    map.whenReady(() => {
      window.requestAnimationFrame(() => {
        map.invalidateSize()

        const [firstCoordinate] = coordinates
        if (coordinates.length === 1 && firstCoordinate) {
          map.setView([firstCoordinate.lat, firstCoordinate.lon], zoom)
          return
        }

        const bounds = L.latLngBounds(
          coordinates.map((c) => [c.lat, c.lon] as [number, number]),
        )

        map.fitBounds(bounds, { padding: [50, 50] })
      })
    })
  }, [coordinates, map, resizeTrigger, skipNextFitRef, zoom])

  return null
}
