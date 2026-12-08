import type { RefObject } from 'react'
import './leafletGlobalSetup'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster'
import * as L from 'leaflet'
import { MapContainer, TileLayer } from 'react-leaflet'
import MarkerClusterGroup from 'react-leaflet-cluster'
import { Widget } from 'scrivito'
import { HoverMarker } from './HoverMarker'
import { CtrlWheelZoom } from './CtrlWheelZoom'
import { ZoomLevelIndicator } from './ZoomLevelIndicator'
import { FitBounds } from './FitBounds'
import { Coordinate } from './OpenStreetMapWidgetUtils'

// Shown when the widget has no marker with valid coordinates yet (e.g. a
// freshly added widget before an address has been geocoded). Adjust to
// whatever location makes sense as a default for this site.
const DEFAULT_MAP_CENTER: L.LatLngExpression = [-37.8579455, 175.680909] // Hobbiton, New Zealand

type Props = {
  coordinates: Coordinate[]
  zoom: number
  isEditMode: boolean
  resizeTrigger: number
  onMarkerDragEnd: (markerWidget: Widget, latlng: L.LatLng) => void
  skipNextFitRef: RefObject<boolean>
  clusterRadius: number
}

// Lower leaflet.markercluster's default small/medium/large thresholds
// (10/100) to fit this widget's typical marker counts.
function createClusterIcon(cluster: L.MarkerCluster) {
  const childCount = cluster.getChildCount()
  let sizeClass = 'large'
  if (childCount < 7) {
    sizeClass = 'small'
  } else if (childCount < 21) {
    sizeClass = 'medium'
  }

  return L.divIcon({
    html: `<div><span>${childCount}</span></div>`,
    className: `marker-cluster marker-cluster-${sizeClass}`,
    iconSize: L.point(40, 40),
  })
}

export default function OpenStreetMapLeafletView({
  coordinates,
  zoom,
  isEditMode,
  resizeTrigger,
  onMarkerDragEnd,
  skipNextFitRef,
  clusterRadius,
}: Props) {
  const [firstCoordinate] = coordinates

  const markers = coordinates.map((coord) => (
    <HoverMarker
      key={coord.markerWidget.id()}
      coord={coord}
      draggable={isEditMode}
      onDragEnd={isEditMode ? onMarkerDragEnd : undefined}
    />
  ))

  return (
    <MapContainer
      center={
        firstCoordinate
          ? [firstCoordinate.lat, firstCoordinate.lon]
          : DEFAULT_MAP_CENTER
      }
      zoom={zoom}
      scrollWheelZoom
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      {isEditMode || clusterRadius <= 0 ? (
        markers
      ) : (
        <MarkerClusterGroup
          maxClusterRadius={clusterRadius}
          chunkedLoading
          iconCreateFunction={createClusterIcon}
        >
          {markers}
        </MarkerClusterGroup>
      )}

      <div className="openstreetmap-widget-overlay">
        <ZoomLevelIndicator />
        <CtrlWheelZoom />
      </div>
      <FitBounds
        coordinates={coordinates}
        zoom={zoom}
        resizeTrigger={resizeTrigger}
        skipNextFitRef={skipNextFitRef}
      />
    </MapContainer>
  )
}
