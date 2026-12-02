import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { OpenStreetMapWidget } from 'src/Widgets/OpenStreetMapWidget/OpenStreetMapWidgetClass'
import { MarkerWidget } from './MarkerWidgetClass'
import { AddressToLocation } from './AddressToLocation'

function makeWidget(attributes: Record<string, unknown> = {}) {
  const widget = new MarkerWidget(attributes)
  const osmWidget = new OpenStreetMapWidget({ markers: [widget] })
  Page.create({ body: [osmWidget] })
  return widget
}

function photonResponse(
  features: Array<{
    properties: Record<string, unknown>
    geometry: { coordinates: [number, number] }
  }>,
) {
  return { json: async () => ({ features }) } as Response
}

beforeEach(() => {
  vi.spyOn(Scrivito, 'canEdit').mockReturnValue(true)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('AddressToLocation', () => {
  it('auto-selects and commits the single matching result', async () => {
    const widget = makeWidget()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        photonResponse([
          {
            properties: {
              name: 'Heilbronn',
              country: 'Germany',
              osm_type: 'R',
              osm_id: 1,
            },
            geometry: { coordinates: [9.22, 49.14] },
          },
        ]),
      ),
    )

    render(<AddressToLocation widget={widget} />)

    fireEvent.change(
      screen.getByLabelText('Address for OpenStreetMap Marker'),
      {
        target: { value: 'Heilbronn' },
      },
    )
    fireEvent.click(screen.getByRole('button', { name: 'Fetch Coordinates' }))

    await waitFor(() => expect(widget.get('lat')).toBe(49.14))
    expect(widget.get('lon')).toBe(9.22)
    expect(widget.get('address')).toBe('Heilbronn, Germany')
  })

  it('shows a picker for multiple matches and commits the chosen one', async () => {
    const widget = makeWidget()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        photonResponse([
          {
            properties: {
              name: 'Heilbronn',
              country: 'Germany',
              osm_type: 'R',
              osm_id: 1,
            },
            geometry: { coordinates: [9.22, 49.14] },
          },
          {
            properties: {
              name: 'Heilbronn am Neckar',
              country: 'Germany',
              osm_type: 'R',
              osm_id: 2,
            },
            geometry: { coordinates: [9.3, 49.2] },
          },
        ]),
      ),
    )

    render(<AddressToLocation widget={widget} />)

    fireEvent.change(
      screen.getByLabelText('Address for OpenStreetMap Marker'),
      {
        target: { value: 'Heilbronn' },
      },
    )
    fireEvent.click(screen.getByRole('button', { name: 'Fetch Coordinates' }))

    const option = await screen.findByRole('button', {
      name: 'Heilbronn am Neckar, Germany',
    })
    fireEvent.click(option)

    await waitFor(() => expect(widget.get('lat')).toBe(49.2))
    expect(widget.get('lon')).toBe(9.3)
  })

  it('shows an error when no address is entered', async () => {
    render(<AddressToLocation widget={makeWidget()} />)

    fireEvent.click(screen.getByRole('button', { name: 'Fetch Coordinates' }))

    expect(
      await screen.findByText('Please enter an address.'),
    ).toBeInTheDocument()
  })

  it('shows an error when no coordinates are found', async () => {
    const widget = makeWidget()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(photonResponse([])))

    render(<AddressToLocation widget={widget} />)

    fireEvent.change(
      screen.getByLabelText('Address for OpenStreetMap Marker'),
      {
        target: { value: 'Nowhereville' },
      },
    )
    fireEvent.click(screen.getByRole('button', { name: 'Fetch Coordinates' }))

    expect(
      await screen.findByText('No coordinates found for this address.'),
    ).toBeInTheDocument()
  })

  it('commits a manually entered latitude on blur', async () => {
    const widget = makeWidget({ address: 'A', lat: 1, lon: 2 })

    render(<AddressToLocation widget={widget} />)

    fireEvent.blur(screen.getByLabelText('Latitude'), {
      target: { value: '12.5' },
    })

    await waitFor(() => expect(widget.get('lat')).toBe(12.5))
  })

  it('disables all inputs and buttons when read-only', () => {
    vi.spyOn(Scrivito, 'canEdit').mockReturnValue(false)
    const widget = makeWidget({ address: 'A', lat: 1, lon: 2 })

    render(<AddressToLocation widget={widget} />)

    expect(
      screen.getByLabelText('Address for OpenStreetMap Marker'),
    ).toHaveAttribute('readonly')
    expect(
      screen.getByRole('button', { name: 'Fetch Coordinates' }),
    ).toBeDisabled()
    expect(screen.getByLabelText('Latitude')).toBeDisabled()
    expect(screen.getByLabelText('Longitude')).toBeDisabled()
  })
})
