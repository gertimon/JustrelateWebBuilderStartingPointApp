import { render, screen } from '@testing-library/react'
import { Page } from 'src/Objs/Page/PageObjClass'
import { MarkerWidget } from 'src/Widgets/MarkerWidget/MarkerWidgetClass'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import { geocodeAddress, Coordinate } from './OpenStreetMapWidgetUtils'
import OpenStreetMapLeafletView from './OpenStreetMapLeafletView'

function makeCoords(positions: [number, number][]): Coordinate[] {
  const markers = positions.map(([lat, lon]) => new MarkerWidget({ lat, lon }))
  Page.create({ body: [new OpenStreetMapWidget({ markers })] })
  return markers.map((marker) => geocodeAddress(marker) as Coordinate)
}

function renderView(
  props: Partial<Parameters<typeof OpenStreetMapLeafletView>[0]> = {},
) {
  return render(
    <OpenStreetMapLeafletView
      coordinates={[]}
      zoom={2}
      isEditMode={false}
      resizeTrigger={0}
      onMarkerDragEnd={vi.fn()}
      skipNextFitRef={{ current: false }}
      clusterRadius={80}
      {...props}
    />,
  )
}

beforeEach(() => {
  // OpenStreetMapLeafletView always mounts a FitBounds child, whose effect
  // schedules a real rAF callback (see FitBounds.test.tsx) — run it
  // synchronously so it can't fire after this test's map is torn down.
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb(0)
    return 0
  })
})

afterEach(() => vi.restoreAllMocks())

describe('OpenStreetMapLeafletView', () => {
  it('renders the OpenStreetMap tile layer with its attribution', () => {
    renderView()

    expect(screen.getByText('© OpenStreetMap contributors')).toBeInTheDocument()
  })

  it('renders every marker individually (unclustered) while in edit mode', () => {
    const coordinates = makeCoords([
      [49.14, 9.22],
      [49.15, 9.23],
    ])
    const { container } = renderView({
      coordinates,
      clusterRadius: 10000,
      isEditMode: true,
    })

    expect(container.querySelectorAll('.custom-marker-icon')).toHaveLength(2)
  })

  it('renders every marker individually (unclustered) when clusterRadius is 0', () => {
    const coordinates = makeCoords([
      [49.14, 9.22],
      [49.15, 9.23],
    ])
    const { container } = renderView({ coordinates, clusterRadius: 0 })

    expect(container.querySelectorAll('.custom-marker-icon')).toHaveLength(2)
  })
})
