import { CSSProperties, useState } from 'react'
import { connect, Widget } from 'scrivito'
import { MapMarkerIcon } from './MapMarkerIcon'
import { ChevronDownIcon, ChevronUpIcon } from 'src/Components/Elements/Icons'

const ICON_SIZE = 24

const LEGEND_ATTRIBUTES = [
  { attribute: 'legendPrimary', color: 'primary' },
  { attribute: 'legendSecondary', color: 'secondary' },
  { attribute: 'legendSuccess', color: 'success' },
  { attribute: 'legendInfo', color: 'info' },
  { attribute: 'legendWarning', color: 'warning' },
  { attribute: 'legendDanger', color: 'danger' },
] as const

export const MapLegend = connect(function MapLegend({
  widget,
}: {
  widget: Widget
}) {
  const [isOpen, setIsOpen] = useState(false)

  const entries = LEGEND_ATTRIBUTES.map(({ attribute, color }) => ({
    color,
    label: widget.get(attribute) as string | undefined,
  })).filter((entry) => entry.label)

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
