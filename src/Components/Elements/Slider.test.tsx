import { act, fireEvent, render, screen } from '@testing-library/react'
import { Slider } from './Slider'

function activeDot(index: number) {
  return screen.getByRole('button', { name: `Go to slide ${index + 1}` })
}

describe('Slider', () => {
  it('renders nothing when there are no slides', () => {
    const { container } = render(<Slider slides={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a single slide without navigation controls', () => {
    render(<Slider slides={['Only slide']} />)

    expect(screen.getByText('Only slide')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Next slide' }),
    ).not.toBeInTheDocument()
  })

  it('shows the first slide as active and renders dots for every slide', () => {
    const { container } = render(
      <Slider slides={['A', 'B', 'C']} ariaLabel="Gallery" />,
    )

    expect(container.querySelector('.slider')).toHaveAttribute(
      'aria-label',
      'Gallery',
    )
    expect(activeDot(0)).toHaveAttribute('aria-current', 'true')
    expect(activeDot(1)).toHaveAttribute('aria-current', 'false')
    expect(activeDot(2)).toHaveAttribute('aria-current', 'false')
  })

  it('advances to the next slide when the next arrow is clicked', () => {
    render(<Slider slides={['A', 'B', 'C']} />)

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }))

    expect(activeDot(1)).toHaveAttribute('aria-current', 'true')
  })

  it('wraps around to the last slide when going previous from the first', () => {
    render(<Slider slides={['A', 'B', 'C']} />)

    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }))

    expect(activeDot(2)).toHaveAttribute('aria-current', 'true')
  })

  it('jumps to a slide when its dot is clicked', () => {
    render(<Slider slides={['A', 'B', 'C']} />)

    fireEvent.click(activeDot(2))

    expect(activeDot(2)).toHaveAttribute('aria-current', 'true')
  })

  it('snaps back to the real slide after animating onto the cloned one', () => {
    render(<Slider slides={['A', 'B', 'C']} />)
    const nextButton = screen.getByRole('button', { name: 'Next slide' })
    const track = document.querySelector('.slider__track')!

    // 3 slides: clicking next 3 times lands on the clone of the first slide.
    // Each click's transition is left to finish (transitionend fired)
    // before the next one starts, as it would for clicks spaced apart.
    fireEvent.click(nextButton)
    fireEvent.transitionEnd(track)
    fireEvent.click(nextButton)
    fireEvent.transitionEnd(track)
    fireEvent.click(nextButton)
    fireEvent.transitionEnd(track)

    expect(activeDot(0)).toHaveAttribute('aria-current', 'true')
  })

  it('ignores a click while the previous transition is still animating', () => {
    render(<Slider slides={['A', 'B', 'C']} />)
    const nextButton = screen.getByRole('button', { name: 'Next slide' })

    // Clicking again before transitionend fires (e.g. double-clicking fast)
    // used to push `position` past the clone range, making the slide
    // disappear. It should instead be ignored until the transition ends.
    fireEvent.click(nextButton)
    fireEvent.click(nextButton)
    fireEvent.click(nextButton)
    fireEvent.click(nextButton)

    expect(activeDot(1)).toHaveAttribute('aria-current', 'true')

    fireEvent.transitionEnd(document.querySelector('.slider__track')!)
    fireEvent.click(nextButton)

    expect(activeDot(2)).toHaveAttribute('aria-current', 'true')
  })

  it('auto-advances after the configured interval', () => {
    vi.useFakeTimers()

    render(<Slider slides={['A', 'B', 'C']} autoScrollInterval={3} />)
    act(() => vi.advanceTimersByTime(3000))

    expect(activeDot(1)).toHaveAttribute('aria-current', 'true')

    vi.useRealTimers()
  })

  it('does not auto-advance when autoScrollInterval is not set', () => {
    vi.useFakeTimers()

    render(<Slider slides={['A', 'B', 'C']} />)
    act(() => vi.advanceTimersByTime(10_000))

    expect(activeDot(0)).toHaveAttribute('aria-current', 'true')

    vi.useRealTimers()
  })
})
