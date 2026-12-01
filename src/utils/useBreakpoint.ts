import { useEffect, useState } from 'react'

// Duplicated here from `$breakpoints` in utils/variables.scss — there's no
// runtime way to enumerate CSS custom properties generically, so this list
// must be kept in sync by hand whenever a breakpoint is added/removed/renamed.
const BREAKPOINT_NAMES = ['mobile', 'tablet', 'desktop'] as const

export type BreakpointName = (typeof BREAKPOINT_NAMES)[number]

function readBreakpointWidths(): Record<BreakpointName, number> {
  const styles = getComputedStyle(document.documentElement)

  return BREAKPOINT_NAMES.reduce((widths, name) => {
    widths[name] =
      parseFloat(styles.getPropertyValue(`--breakpoint-${name}`)) || 0
    return widths
  }, {} as Record<BreakpointName, number>)
}

// Exclusive, non-overlapping buckets: the active breakpoint is the widest
// one whose configured width is still <= windowWidth. E.g. with
// mobile/tablet/desktop at 0/768/1024, width 1023 resolves to 'tablet',
// width 1024 resolves to 'desktop'.
function currentBreakpoint(
  windowWidth: number,
  breakpointWidths: Record<BreakpointName, number>,
): BreakpointName {
  const widestFirst = [...BREAKPOINT_NAMES].sort(
    (a, b) => breakpointWidths[b] - breakpointWidths[a],
  )

  return (
    widestFirst.find((name) => windowWidth >= breakpointWidths[name]) ??
    widestFirst[widestFirst.length - 1]!
  )
}

// Whether `name` is the currently active named breakpoint (as defined in
// utils/variables.scss). Safe during prerendering: never touches
// window/document outside useEffect, so it's `false` until mounted client-side.
export function useBreakpoint(name: BreakpointName): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const breakpointWidths = readBreakpointWidths()

    const update = () => {
      setActive(currentBreakpoint(window.innerWidth, breakpointWidths) === name)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [name])

  return active
}
