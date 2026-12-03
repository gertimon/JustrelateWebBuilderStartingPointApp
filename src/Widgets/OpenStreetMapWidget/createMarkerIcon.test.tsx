import { createMarkerIcon } from './createMarkerIcon'

describe('createMarkerIcon', () => {
  it('renders a divIcon containing a MapMarkerIcon in the given color', () => {
    const icon = createMarkerIcon('success')

    expect(icon.options.html).toContain('text-success')
    expect(icon.options.className).toBe('custom-marker-icon')
  })

  it('anchors the icon at its bottom tip, with the popup above it', () => {
    const icon = createMarkerIcon('primary')

    expect(icon.options.iconSize).toEqual([32, 32])
    expect(icon.options.iconAnchor).toEqual([16, 32])
    expect(icon.options.popupAnchor).toEqual([0, -32])
  })
})
