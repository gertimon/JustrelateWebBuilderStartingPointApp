import { lazy, Suspense, useCallback, useRef } from 'react'
import {
  connect,
  isInPlaceEditingActive,
  provideComponent,
  urlFor,
  Widget,
  WidgetTag,
} from 'scrivito'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import {
  getMarkerKeys,
  useMarkerCoordinates,
  useOrientation,
} from './OpenStreetMapWidgetUtils'
import { MapLegend } from './MapLegend'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { MarkerWidgetInstance } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'

const OpenStreetMapLeafletView = lazy(
  () => import('./OpenStreetMapLeafletView'),
)

export const OpenStreetMapWidgetComponent = connect(
  function OpenStreetMapWidgetComponent({ widget }: { widget: Widget }) {
    const markers = (widget.get('markers') || []) as MarkerWidgetInstance[]
    const markerKeys = getMarkerKeys(markers)
    const coordinates = useMarkerCoordinates(markers, markerKeys)
    const [isPortrait, resizeId] = useOrientation()
    const isEditMode = isInPlaceEditingActive()
    const zoom = 15
    const clusterRadius = (widget.get('clusterRadius') as number) ?? 80
    const skipNextFitRef = useRef(false)

    const handleMarkerDragEnd = useCallback(
      (markerWidget: Widget, latlng: { lat: number; lng: number }) => {
        skipNextFitRef.current = true
        markerWidget.update({ lat: latlng.lat, lon: latlng.lng })
      },
      [],
    )

    const aspectRatio = isPortrait ? '9/16' : '16/9'
    const lang = widget.obj()?.language() || 'en'
    const markerListLabel = lang.startsWith('de')
      ? 'Standorte auf der Karte'
      : 'Locations on the map'
    const mapLabel = lang.startsWith('de') ? 'Karte' : 'Map'

    return (
      <WidgetTag
        className={`widget openstreetmap-widget openstreetmap-widget--${
          isPortrait ? 'portrait' : 'landscape'
        }`}
        style={widgetSpacingStyle(widget)}
      >
        <ul className="sr-only" aria-label={markerListLabel}>
          {coordinates.map((coord) => {
            const link = coord.markerWidget.get('link')
            const url = link && urlFor(link)
            const label = coord.headline || coord.address

            return (
              <li key={coord.markerWidget.id()}>
                {url ? <a href={url}>{label}</a> : label}
                {coord.address && coord.headline && <> – {coord.address}</>}
              </li>
            )
          })}
        </ul>

        <div
          className="openstreetmap-widget__map"
          style={{ width: '100%', aspectRatio }}
          role="region"
          aria-label={mapLabel}
        >
          <Suspense
            fallback={
              <div
                className="openstreetmap-widget__map-fallback"
                style={{ width: '100%', height: '100%' }}
              />
            }
          >
            <OpenStreetMapLeafletView
              coordinates={coordinates}
              zoom={zoom}
              isEditMode={isEditMode}
              resizeTrigger={resizeId}
              onMarkerDragEnd={handleMarkerDragEnd}
              skipNextFitRef={skipNextFitRef}
              clusterRadius={clusterRadius}
            />
          </Suspense>
        </div>

        <MapLegend widget={widget} />
      </WidgetTag>
    )
  },
)

provideComponent(OpenStreetMapWidget, OpenStreetMapWidgetComponent)
