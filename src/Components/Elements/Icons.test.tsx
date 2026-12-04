import { render } from '@testing-library/react'
import {
  ArrowLeftRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CloseIcon,
  CopyIcon,
  ExternalLinkIcon,
  SearchIcon,
} from './Icons'

const icons = {
  ArrowLeftRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CloseIcon,
  CopyIcon,
  ExternalLinkIcon,
  SearchIcon,
}

describe('Icons', () => {
  it.each(Object.entries(icons))(
    '%s renders an svg with at least one path',
    (_name, IconComponent) => {
      const { container } = render(<IconComponent />)

      expect(container.querySelector('svg')).toBeInTheDocument()
      expect(container.querySelectorAll('path').length).toBeGreaterThan(0)
    },
  )

  it('renders both of ExternalLinkIcon’s paths', () => {
    const { container } = render(<ExternalLinkIcon />)

    expect(container.querySelectorAll('path')).toHaveLength(2)
  })

  it('uses the evenodd fill rule for CopyIcon’s cutouts', () => {
    const { container } = render(<CopyIcon />)

    expect(container.querySelector('path')).toHaveAttribute(
      'fill-rule',
      'evenodd',
    )
  })
})
