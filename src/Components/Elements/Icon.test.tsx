import { render } from '@testing-library/react'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders an svg with the given path and a default 16px size', () => {
    const { container } = render(<Icon path="M0 0h1v1" />)
    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('height', '16')
    expect(svg).toHaveAttribute('viewBox', '0 0 16 16')
    expect(svg?.querySelector('path')).toHaveAttribute('d', 'M0 0h1v1')
  })

  it('applies a custom size and className', () => {
    const { container } = render(
      <Icon path="M0 0h1v1" size={24} className="my-icon" />,
    )
    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('width', '24')
    expect(svg).toHaveAttribute('height', '24')
    expect(svg).toHaveClass('my-icon')
  })

  it('renders one path per entry when given multiple paths', () => {
    const { container } = render(<Icon path={['M0 0h1v1', 'M1 1h2v2']} />)
    const paths = container.querySelectorAll('path')

    expect(paths).toHaveLength(2)
    expect(paths[0]).toHaveAttribute('d', 'M0 0h1v1')
    expect(paths[1]).toHaveAttribute('d', 'M1 1h2v2')
  })

  it('applies fillRule to every path when given', () => {
    const { container } = render(
      <Icon path={['M0 0h1v1', 'M1 1h2v2']} fillRule="evenodd" />,
    )
    const paths = container.querySelectorAll('path')

    expect(paths.length).toBeGreaterThan(0)
    paths.forEach((path) => {
      expect(path).toHaveAttribute('fill-rule', 'evenodd')
    })
  })
})
