import { CSSProperties, useState } from 'react'
import { connect, Widget } from 'scrivito'
import { MapMarkerIcon } from './MapMarkerIcon'
import { ChevronDownIcon, ChevronUpIcon } from 'src/Components/Elements/Icons'
import { highlightColors } from 'src/constants'

const ICON_SIZE = 24

function parseLegend(raw: unknown): Record<string, string> {
  if (typeof raw !== 'string' || raw === '') return {}

  try {
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? parsed
      : {}
  } catch {
    return {}
  }
}

export const MapLegend = connect(function MapLegend({
  widget,
}: {
  widget: Widget
}) {
  const [isOpen, setIsOpen] = useState(false)

  const legend = parseLegend(widget.get('legend'))
  const entries = highlightColors
    .map((color) => ({ color, label: legend[color] as string | undefined }))
    .filter((entry) => entry.label)

  if (entries.length === 0) return null

  const lang = widget.obj()?.language() || 'en'
  const legendLabel = lang.startsWith('de') ? 'Legende' : 'Legend'

  return (
    <div className="openstreetmap-widget-legend">
      <button
        type="button"
        className="openstreetmap-widget-legend__toggle"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={legendLabel}
        title={legendLabel}
      >
        {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
      </button>
      <ul
        className={`openstreetmap-widget-legend__list${
          isOpen ? ' openstreetmap-widget-legend__list--open' : ''
        }`}
        aria-hidden={!isOpen}
      >
        {entries.map((entry) => (
          <li key={entry.color}>
            <span
              className="openstreetmap-widget-legend__icon"
              style={{ '--icon-size': `${ICON_SIZE}px` } as CSSProperties}
            >
              <MapMarkerIcon color={entry.color} size={ICON_SIZE} />
            </span>
            {entry.label}
          </li>
        ))}
      </ul>
    </div>
  )
})
