import { useCallback, useMemo, useRef } from 'react'
import {
  LatLng,
  LeafletEventHandlerFnMap,
  Marker as LeafletMarker,
} from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import { Widget } from 'scrivito'
import { MarkerPopup } from './MarkerPopup'
import { createMarkerIcon } from './createMarkerIcon'
import { Coordinate } from './OpenStreetMapWidgetUtils'

type Props = {
  coord: Coordinate
  draggable?: boolean
  onDragEnd?: (markerWidget: Widget, latlng: LatLng) => void
}

export function HoverMarker({ coord, draggable, onDragEnd }: Props) {
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const markerRef = useRef<LeafletMarker | null>(null)

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      markerRef.current?.closePopup()
    }, 200)
  }, [])

  // react-leaflet-cluster destabilizes markers whose React element is
  // recreated on every parent re-render (see upstream issue #38), so the
  // whole Marker element must be memoized, not just individual props.
  return useMemo(() => {
    const eventHandlers: LeafletEventHandlerFnMap = {}

    if (onDragEnd) {
      eventHandlers.dragend = (e) =>
        onDragEnd(coord.markerWidget, e.target.getLatLng())
    }

    // While draggable (edit mode), the hover popup sits right on top of the
    // marker and gets in the way of grabbing it, so it is left unbound.
    if (!draggable) {
      eventHandlers.mouseover = () => {
        cancelClose()
        markerRef.current?.openPopup()
      }
      eventHandlers.mouseout = scheduleClose
      eventHandlers.popupopen = (e) => {
        const container = e.popup.getElement()
        if (container) {
          container.addEventListener('mouseenter', cancelClose)
          container.addEventListener('mouseleave', scheduleClose)
        }
      }
      eventHandlers.popupclose = (e) => {
        const container = e.popup.getElement()
        if (container) {
          container.removeEventListener('mouseenter', cancelClose)
          container.removeEventListener('mouseleave', scheduleClose)
        }
      }
    }

    return (
      <Marker
        ref={markerRef}
        position={[coord.lat, coord.lon]}
        icon={createMarkerIcon(coord.color)}
        draggable={draggable}
        eventHandlers={eventHandlers}
      >
        {!draggable && (
          <Popup>
            <MarkerPopup coord={coord} />
          </Popup>
        )}
      </Marker>
    )
  }, [coord, cancelClose, scheduleClose, draggable, onDragEnd])
}
