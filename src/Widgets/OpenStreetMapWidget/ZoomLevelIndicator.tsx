import { useReducer } from 'react'
import { useMap, useMapEvent } from 'react-leaflet'

// Shown while the map's zoom bounds aren't known yet (e.g. before the tile
// layer has registered its own max zoom), so the bar renders empty instead
// of full or NaN-width.
const FALLBACK_FILL_PERCENT = 0

export function ZoomLevelIndicator() {
  const map = useMap()
  // `map.getZoom()`/`getMinZoom()`/`getMaxZoom()` are read fresh on every
  // render below, so this only needs to force a re-render, not mirror any of
  // them in state — mirroring just `zoom` previously meant that re-firing
  // "zoomlevelschange" with an unchanged zoom level (e.g. the tile layer
  // registering its max zoom after this component's first render, which
  // always happens when there's no marker to trigger a real zoom change) was
  // a no-op state update, leaving the bar stuck at its fallback value.
  const [, rerender] = useReducer((tick: number) => tick + 1, 0)
  useMapEvent('zoom', rerender)
  useMapEvent('zoomlevelschange', rerender)

  const zoom = map.getZoom()
  const minZoom = map.getMinZoom()
  const maxZoom = map.getMaxZoom()
  const range = maxZoom - minZoom
  const fillPercent =
    Number.isFinite(range) && range > 0
      ? (Math.min(Math.max(zoom, minZoom), maxZoom) - minZoom) / range
      : FALLBACK_FILL_PERCENT

  return (
    <div
      className="openstreetmap-widget-zoom"
      title={`Zoom: ${zoom}/${maxZoom}`}
    >
      <div
        className="openstreetmap-widget-zoom__fill"
        style={{ width: `${fillPercent * 100}%` }}
      />
    </div>
  )
}
