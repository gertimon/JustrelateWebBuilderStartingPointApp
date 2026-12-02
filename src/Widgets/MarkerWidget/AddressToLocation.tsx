import { useEffect, useState } from 'react'
import {
  canEdit,
  connect,
  isComparisonActive,
  uiContext,
  Widget,
} from 'scrivito'
import './AddressToLocation.css'

type PhotonProperties = {
  name?: string
  street?: string
  housenumber?: string
  postcode?: string
  city?: string
  state?: string
  country?: string
  osm_type?: string
  osm_id?: number
}

type PhotonFeature = {
  properties: PhotonProperties
  geometry: { coordinates: [number, number] }
}

type NormalizedResult = {
  key: string
  lat: number
  lon: number
  label: string
}

function formatLabel(properties: PhotonProperties): string {
  const parts = [
    properties.name,
    [properties.street, properties.housenumber].filter(Boolean).join(' '),
    [properties.postcode, properties.city].filter(Boolean).join(' '),
    properties.state,
    properties.country,
  ].filter(Boolean)

  return [...new Set(parts)].join(', ')
}

function normalizeFeature(feature: PhotonFeature): NormalizedResult {
  const [lon, lat] = feature.geometry.coordinates

  return {
    key: `${feature.properties.osm_type ?? ''}-${feature.properties.osm_id ?? ''}`,
    lat,
    lon,
    label: formatLabel(feature.properties),
  }
}

export const AddressToLocation = connect(function AddressToLocation({
  widget,
}: {
  widget: Widget
}) {
  const [address, setAddress] = useState(
    (widget.get('address') as string) || '',
  )
  const [lat, setLat] = useState<string | number>(
    (widget.get('lat') as number) ?? '',
  )
  const [lon, setLon] = useState<string | number>(
    (widget.get('lon') as number) ?? '',
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<{ message: string; detail?: string }>()
  const [results, setResults] = useState<NormalizedResult[]>([])

  const readOnly = !canEdit(widget.obj()) || isComparisonActive()
  const { theme } = uiContext() || { theme: null }

  useEffect(() => {
    setAddress((widget.get('address') as string) || '')
    setLat((widget.get('lat') as number) ?? '')
    setLon((widget.get('lon') as number) ?? '')
  }, [widget])

  const selectResult = async (result: NormalizedResult) => {
    if (!Number.isFinite(result.lat) || !Number.isFinite(result.lon)) {
      setError({ message: 'Invalid geocoordinates received.' })
      return
    }

    setResults([])
    setAddress(result.label)
    setLat(result.lat)
    setLon(result.lon)

    await widget.update({
      address: result.label,
      lat: result.lat,
      lon: result.lon,
    })
  }

  const commitCoordinate = async (attribute: 'lat' | 'lon', value: string) => {
    const parsed = parseFloat(value)

    if (!Number.isFinite(parsed)) {
      setError({ message: 'Latitude and longitude must be valid numbers.' })
      return
    }

    setError(undefined)
    await widget.update({ [attribute]: parsed })
  }

  const fetchLocation = async () => {
    if (!address.trim()) {
      setError({ message: 'Please enter an address.' })
      return
    }

    setLoading(true)
    setError(undefined)
    setResults([])

    try {
      const response = await fetch(
        `https://photon.komoot.io/api/?lang=de&limit=5&q=${encodeURIComponent(
          address,
        )}`,
      )
      const data = await response.json()
      const features: PhotonFeature[] = data?.features || []

      if (features.length === 0) {
        setError({ message: 'No coordinates found for this address.' })
        return
      }

      const normalized = features.map(normalizeFeature)
      const uniqueResults = normalized.filter(
        (result, index) =>
          normalized.findIndex((r) => r.label === result.label) === index,
      )

      const [onlyResult] = uniqueResults
      if (uniqueResults.length === 1 && onlyResult) {
        await selectResult(onlyResult)
        return
      }

      setResults(uniqueResults)
    } catch (err) {
      console.error('AddressToLocation geocoding failed', err)
      setError({
        message: 'Error fetching address. Please try again later.',
        detail: String(err),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`address-to-location${theme ? ` scrivito_${theme}` : ''}`}>
      <div className="address-to-location-field">
        <label
          className="address-to-location-label"
          htmlFor="osm-address-input"
        >
          Address for OpenStreetMap Marker
        </label>
        <input
          id="osm-address-input"
          type="text"
          className="address-to-location-input"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          placeholder="e.g., Heilbronn, Germany"
          readOnly={readOnly}
        />
      </div>
      <button
        type="button"
        className="address-to-location-button"
        onClick={fetchLocation}
        disabled={readOnly || loading}
      >
        {loading ? 'Fetching coordinates…' : 'Fetch Coordinates'}
      </button>
      {error && (
        <div className="address-to-location-error">
          <span>{error.message}</span>
          {error.detail && <span>{error.detail}</span>}
        </div>
      )}
      {results.length > 1 && (
        <div className="address-to-location-results">
          <div className="address-to-location-results-intro">
            Multiple matches found, please select one:
          </div>
          {results.map((result) => (
            <button
              key={result.key}
              type="button"
              className="address-to-location-result"
              onClick={() => selectResult(result)}
              disabled={readOnly}
            >
              {result.label}
            </button>
          ))}
        </div>
      )}
      <div className="address-to-location-coords">
        <div className="address-to-location-field">
          <label className="address-to-location-label" htmlFor="osm-lat-input">
            Latitude
          </label>
          <input
            id="osm-lat-input"
            type="number"
            step="any"
            className="address-to-location-input"
            value={lat}
            onChange={(event) => setLat(event.target.value)}
            onBlur={(event) => commitCoordinate('lat', event.target.value)}
            disabled={readOnly}
          />
        </div>
        <div className="address-to-location-field">
          <label className="address-to-location-label" htmlFor="osm-lon-input">
            Longitude
          </label>
          <input
            id="osm-lon-input"
            type="number"
            step="any"
            className="address-to-location-input"
            value={lon}
            onChange={(event) => setLon(event.target.value)}
            onBlur={(event) => commitCoordinate('lon', event.target.value)}
            disabled={readOnly}
          />
        </div>
      </div>
      <div className="address-to-location-hint">
        Manually adjust the coordinates to fine-tune the marker position, or
        drag the marker on the map while editing.
      </div>
    </div>
  )
})
