import { render } from '@testing-library/react'
import { MapMarkerIcon } from './MapMarkerIcon'

describe('MapMarkerIcon', () => {
  it('uses the given color and size', () => {
    const { container } = render(<MapMarkerIcon color="danger" size={32} />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('text-danger')
    expect(svg).toHaveAttribute('width', '32')
    expect(svg).toHaveAttribute('height', '32')
  })

  it('defaults to primary color and a size of 42', () => {
    const { container } = render(<MapMarkerIcon />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('text-primary')
    expect(svg).toHaveAttribute('width', '42')
    expect(svg).toHaveAttribute('height', '42')
  })
})
