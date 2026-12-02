import { ReactNode, TransitionEvent, useEffect, useRef, useState } from 'react'

export function Slider({
  slides,
  ariaLabel,
  autoScrollInterval,
}: {
  slides: ReactNode[]
  ariaLabel?: string
  autoScrollInterval?: number | null
}) {
  const count = slides.length
  const loop = count > 1

  // To make the carousel appear endless, a clone of the last slide is
  // placed before the first slide and a clone of the first slide after the
  // last one. Stepping onto a clone is animated like any other slide, and
  // once that animation finishes we jump to the matching real slide with
  // the transition turned off, so the loop point is invisible to the user.
  const extendedSlides = loop
    ? [slides[count - 1], ...slides, slides[0]]
    : slides

  const [position, setPosition] = useState(loop ? 1 : 0)
  const [withTransition, setWithTransition] = useState(true)

  // Guards against rapid clicking: while a slide-to-clone transition is
  // still playing, `position` can temporarily sit on a clone (0 or
  // count + 1) before handleTransitionEnd snaps it back. Letting another
  // click move it further in the meantime would push it outside the
  // extendedSlides range (e.g. -1 or count + 2), which has no slide.
  const animatingRef = useRef(false)

  useEffect(() => {
    if (!loop || !autoScrollInterval || autoScrollInterval <= 0) return
    const intervalMs = autoScrollInterval * 1000

    // While the tab is hidden, browsers stop running CSS transitions, so
    // the clone-snap in handleTransitionEnd never fires. A backgrounded
    // timer would keep advancing `position` regardless and overshoot past
    // the clone, so autoplay is paused while hidden and restarted with a
    // fresh, full-length delay once the tab is visible again.
    let timer: ReturnType<typeof setTimeout> | undefined

    function scheduleNext() {
      clearTimeout(timer)
      if (document.hidden) return

      timer = setTimeout(() => {
        if (animatingRef.current) return
        animatingRef.current = true
        setWithTransition(true)
        setPosition((prev) => prev + 1)
      }, intervalMs)
    }

    scheduleNext()
    document.addEventListener('visibilitychange', scheduleNext)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', scheduleNext)
    }
  }, [loop, autoScrollInterval, position])

  if (count === 0) return null

  const activeIndex = loop ? (position - 1 + count) % count : position

  return (
    <div
      className="slider"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="slider__viewport">
        <div
          className="slider__track"
          style={{
            transform: `translateX(-${position * 100}%)`,
            transition: withTransition ? undefined : 'none',
          }}
          onTransitionEnd={loop ? handleTransitionEnd : undefined}
        >
          {extendedSlides.map((slide, index) => (
            <div
              className="slider__slide"
              key={index}
              aria-hidden={index !== position}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {loop && (
        <>
          <button
            type="button"
            className="slider__arrow slider__arrow--prev"
            aria-label="Previous slide"
            onClick={() => goTo(position - 1)}
          >
            <SliderArrowIcon />
          </button>
          <button
            type="button"
            className="slider__arrow slider__arrow--next"
            aria-label="Next slide"
            onClick={() => goTo(position + 1)}
          >
            <SliderArrowIcon />
          </button>

          <div className="slider__dots">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={
                  index === activeIndex
                    ? 'slider__dot slider__dot--active'
                    : 'slider__dot'
                }
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex}
                onClick={() => goTo(index + 1)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )

  function goTo(nextPosition: number) {
    if (animatingRef.current) return
    animatingRef.current = true
    setWithTransition(true)
    setPosition(nextPosition)
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return

    if (position === 0) {
      setWithTransition(false)
      setPosition(count)
    } else if (position === count + 1) {
      setWithTransition(false)
      setPosition(1)
    }
    animatingRef.current = false
  }
}

function SliderArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M6 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
