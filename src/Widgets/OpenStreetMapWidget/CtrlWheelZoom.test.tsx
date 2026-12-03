import { fireEvent, render, screen } from '@testing-library/react'
import { MapContainer } from 'react-leaflet'
import { CtrlWheelZoom } from './CtrlWheelZoom'

function mockNavigator({
  userAgent,
  platform = '',
  maxTouchPoints = 0,
}: {
  userAgent: string
  platform?: string
  maxTouchPoints?: number
}) {
  Object.defineProperty(window.navigator, 'userAgent', {
    value: userAgent,
    configurable: true,
  })
  Object.defineProperty(window.navigator, 'platform', {
    value: platform,
    configurable: true,
  })
  Object.defineProperty(window.navigator, 'maxTouchPoints', {
    value: maxTouchPoints,
    configurable: true,
  })
}

function renderInMap() {
  const { container } = render(
    <MapContainer center={[0, 0]} zoom={2} style={{ height: 100, width: 100 }}>
      <CtrlWheelZoom />
    </MapContainer>,
  )
  return container.querySelector('.leaflet-container') as HTMLElement
}

describe('CtrlWheelZoom', () => {
  it('shows a Ctrl hint on desktop Windows', () => {
    mockNavigator({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      platform: 'Win32',
    })

    renderInMap()

    expect(screen.getByText('Press Ctrl to zoom')).toBeInTheDocument()
  })

  it('shows a Cmd hint on desktop Mac', () => {
    mockNavigator({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: 'MacIntel',
    })

    renderInMap()

    expect(screen.getByText('Press ⌘ (CMD) to zoom')).toBeInTheDocument()
  })

  it('shows no hint on a touch device', () => {
    mockNavigator({
      userAgent: 'Mozilla/5.0 (Linux; Android 10)',
      maxTouchPoints: 5,
    })

    const map = renderInMap()

    expect(map.querySelector('.openstreetmap-widget-ctrl')).toBeNull()
  })

  it('lets the page scroll when the wheel is used without Ctrl/Cmd', () => {
    mockNavigator({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' })
    const stopImmediatePropagation = vi.spyOn(
      WheelEvent.prototype,
      'stopImmediatePropagation',
    )
    const preventDefault = vi.spyOn(WheelEvent.prototype, 'preventDefault')
    const map = renderInMap()

    fireEvent.wheel(map, { ctrlKey: false })

    expect(stopImmediatePropagation).toHaveBeenCalled()
    expect(preventDefault).not.toHaveBeenCalled()
  })

  it('prevents the default browser zoom when Ctrl/Cmd is held, letting leaflet zoom instead', () => {
    mockNavigator({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' })
    const stopImmediatePropagation = vi.spyOn(
      WheelEvent.prototype,
      'stopImmediatePropagation',
    )
    const preventDefault = vi.spyOn(WheelEvent.prototype, 'preventDefault')
    const map = renderInMap()

    fireEvent.wheel(map, { ctrlKey: true })

    expect(preventDefault).toHaveBeenCalled()
    expect(stopImmediatePropagation).not.toHaveBeenCalled()
  })
})
