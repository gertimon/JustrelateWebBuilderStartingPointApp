import { useEffect, useRef, useState } from 'react'
import { MarkerWidgetInstance } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'

type RawCoordinate = {
  lat: number | null
  lon: number | null
  address?: string
  headline?: string
  color: string
  markerWidget: MarkerWidgetInstance
}

export type Coordinate = Omit<RawCoordinate, 'lat' | 'lon'> & {
  lat: number
  lon: number
}

export const geocodeAddress = (
  markerWidget: MarkerWidgetInstance,
): RawCoordinate => ({
  lat: markerWidget.get('lat'),
  lon: markerWidget.get('lon'),
  address: markerWidget.get('address'),
  headline: markerWidget.get('headline') || undefined,
  color: markerWidget.get('color') || 'primary',
  markerWidget,
})

export const getMarkerKeys = (markers: MarkerWidgetInstance[]): string =>
  markers
    .map((m) => {
      const link = m.get('link')
      return [
        m.get('address'),
        m.get('lat'),
        m.get('lon'),
        m.get('color'),
        link?.url() || link?.obj()?.id(),
        link?.title(),
      ].join('-')
    })
    .join('|')

export const filterValidCoordinates = (coords: RawCoordinate[]): Coordinate[] =>
  coords.filter((coord): coord is Coordinate =>
    Boolean(
      coord &&
      coord.lat !== null &&
      coord.lat !== undefined &&
      coord.lon !== null &&
      coord.lon !== undefined &&
      !Number.isNaN(coord.lat) &&
      !Number.isNaN(coord.lon),
    ),
  )

export const useOrientation = (): [boolean, number] => {
  const [isPortrait, setIsPortrait] = useState(true)
  const [resizeId, setResizeId] = useState(0)
  const resizeTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const updateState = () => {
      setIsPortrait(window.innerHeight >= window.innerWidth)
      setResizeId((id) => id + 1)
    }

    const debouncedUpdate = () => {
      if (resizeTimerRef.current) {
        window.clearTimeout(resizeTimerRef.current)
      }
      resizeTimerRef.current = window.setTimeout(updateState, 150)
    }

    updateState()

    window.addEventListener('resize', debouncedUpdate)
    return () => {
      window.removeEventListener('resize', debouncedUpdate)
      if (resizeTimerRef.current) {
        window.clearTimeout(resizeTimerRef.current)
      }
    }
  }, [])

  return [isPortrait, resizeId]
}

export const useMarkerCoordinates = (
  markers: MarkerWidgetInstance[],
  markerKeys: string,
): Coordinate[] => {
  const [coordinates, setCoordinates] = useState<Coordinate[]>([])

  useEffect(() => {
    const results = markers.map((markerWidget) => geocodeAddress(markerWidget))

    setCoordinates(filterValidCoordinates(results))
    // markerKeys is the stable change-detection key for markers, whose array
    // identity is never stable across renders (widget.get() returns a fresh
    // array every call), so it must be excluded here.
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [markerKeys])

  return coordinates
}
