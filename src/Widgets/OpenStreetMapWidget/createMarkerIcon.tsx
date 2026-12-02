import * as L from 'leaflet'
import * as ReactDOMServer from 'react-dom/server'
import { MapMarkerIcon } from './MapMarkerIcon'

export function createMarkerIcon(color: string): L.DivIcon {
  return L.divIcon({
    html: ReactDOMServer.renderToString(<MapMarkerIcon color={color} />),
    className: 'custom-marker-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
}
