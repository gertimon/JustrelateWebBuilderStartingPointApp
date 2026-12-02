import { useEffect, useState } from 'react'
import { useMap } from 'react-leaflet'

export function CtrlWheelZoom() {
  const map = useMap()
  const [hint, setHint] = useState('')

  useEffect(() => {
    const container = map.getContainer()
    const handleWheel = (event: WheelEvent) => {
      const ctrlOrMeta = event.ctrlKey || event.metaKey
      if (!ctrlOrMeta) {
        event.stopImmediatePropagation()
        return
      }
      event.preventDefault()
    }

    container.addEventListener('wheel', handleWheel, {
      passive: false,
      capture: true,
    })

    return () => {
      container.removeEventListener('wheel', handleWheel, {
        capture: true,
      })
    }
  }, [map])

  useEffect(() => {
    const userAgent = window.navigator.userAgent || ''
    const isTouch =
      typeof window.navigator.maxTouchPoints === 'number' &&
      window.navigator.maxTouchPoints > 0
    const isMobile = /Mobi|Android|iP(hone|od|ad)|Windows Phone/i.test(
      userAgent,
    )
    const isDesktop = !isTouch && !isMobile

    if (!isDesktop) {
      setHint('')
      return
    }

    const platform = window.navigator.platform
    const isMac = platform
      ? /Mac|iP(hone|ad|od)/i.test(platform)
      : /Mac|iP(hone|ad|od)/i.test(userAgent)

    setHint(isMac ? 'Press ⌘ (CMD) to zoom' : 'Press Ctrl to zoom')
  }, [])

  if (!hint) return null

  return <div className="openstreetmap-widget-ctrl">{hint}</div>
}
