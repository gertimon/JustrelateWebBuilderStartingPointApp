import { act, renderHook } from '@testing-library/react'
import { useBreakpoint } from './useBreakpoint'

function setInnerWidth(width: number) {
  Object.defineProperty(window, 'innerWidth', {
    value: width,
    writable: true,
    configurable: true,
  })
}

function fireResize() {
  act(() => {
    window.dispatchEvent(new Event('resize'))
  })
}

beforeEach(() => {
  document.documentElement.style.setProperty('--breakpoint-mobile', '0')
  document.documentElement.style.setProperty('--breakpoint-tablet', '768px')
  document.documentElement.style.setProperty('--breakpoint-desktop', '1024px')
})

describe('useBreakpoint', () => {
  it('reports mobile active for a narrow width', () => {
    setInnerWidth(500)
    const { result } = renderHook(() => useBreakpoint('mobile'))
    expect(result.current).toBe(true)
  })

  it('reports tablet and desktop inactive for a mobile-range width', () => {
    setInnerWidth(500)
    expect(renderHook(() => useBreakpoint('tablet')).result.current).toBe(
      false,
    )
    expect(renderHook(() => useBreakpoint('desktop')).result.current).toBe(
      false,
    )
  })

  it('resolves to mobile one pixel below the tablet width', () => {
    setInnerWidth(767)
    expect(renderHook(() => useBreakpoint('mobile')).result.current).toBe(
      true,
    )
    expect(renderHook(() => useBreakpoint('tablet')).result.current).toBe(
      false,
    )
  })

  it('resolves to tablet at exactly the tablet width (inclusive lower bound)', () => {
    setInnerWidth(768)
    expect(renderHook(() => useBreakpoint('tablet')).result.current).toBe(
      true,
    )
  })

  it('resolves to tablet one pixel below the desktop width', () => {
    setInnerWidth(1023)
    expect(renderHook(() => useBreakpoint('tablet')).result.current).toBe(
      true,
    )
    expect(renderHook(() => useBreakpoint('desktop')).result.current).toBe(
      false,
    )
  })

  it('resolves to desktop at exactly the desktop width, with no upper bound', () => {
    setInnerWidth(1024)
    expect(renderHook(() => useBreakpoint('desktop')).result.current).toBe(
      true,
    )
    setInnerWidth(5000)
    expect(renderHook(() => useBreakpoint('desktop')).result.current).toBe(
      true,
    )
  })

  it('updates when the window is resized', () => {
    setInnerWidth(500)
    const { result } = renderHook(() => useBreakpoint('tablet'))
    expect(result.current).toBe(false)

    setInnerWidth(800)
    fireResize()

    expect(result.current).toBe(true)
  })
})
