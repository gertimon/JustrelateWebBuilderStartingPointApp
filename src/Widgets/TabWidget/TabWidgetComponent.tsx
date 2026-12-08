import { useState } from 'react'
import {
  provideComponent,
  ContentTag,
  WidgetTag,
  Widget,
  isInPlaceEditingActive,
} from 'scrivito'
import { PanelWidgetInstance } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { TabWidget } from './TabWidgetClass'

export const TabWidgetComponent = ({ widget }: { widget: Widget }) => {
  const panels = widget.get('panels') as PanelWidgetInstance[]

  if (isInPlaceEditingActive()) {
    return (
      <WidgetTag
        className="widget tab-widget panel-group panel-group--accordion"
        style={widgetSpacingStyle(widget)}
      >
        <ContentTag content={widget} attribute="panels" renderEmptyAttribute />
      </WidgetTag>
    )
  }

  if (panels.length === 0) return null

  return <Tabs widget={widget} panels={panels} />
}
provideComponent(TabWidget, TabWidgetComponent)

function Tabs({
  widget,
  panels,
}: {
  widget: Widget
  panels: PanelWidgetInstance[]
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const safeIndex = Math.min(activeIndex, panels.length - 1)

  return (
    <WidgetTag
      className="widget tab-widget panel-group panel-group--tabs"
      style={widgetSpacingStyle(widget)}
    >
      <div className="panel-group__nav" role="tablist">
        {panels.map((panel, index) => {
          const isActive = index === safeIndex
          return (
            <button
              key={panel.id()}
              type="button"
              role="tab"
              id={`tab-${panel.id()}`}
              aria-selected={isActive}
              aria-controls={`panel-${panel.id()}`}
              tabIndex={isActive ? 0 : -1}
              className={
                isActive
                  ? 'panel-group__header panel-group__header--active'
                  : 'panel-group__header'
              }
              onClick={() => setActiveIndex(index)}
            >
              <span className="panel-group__label">
                {(panel.get('label') as string) || 'Tab'}
              </span>
            </button>
          )
        })}
      </div>

      {panels.map((panel, index) => (
        <div
          key={panel.id()}
          role="tabpanel"
          id={`panel-${panel.id()}`}
          aria-labelledby={`tab-${panel.id()}`}
          className={
            index === safeIndex
              ? 'panel-group__item panel-group__item--active'
              : 'panel-group__item'
          }
        >
          <div className="panel-group__content">
            <ContentTag content={panel} attribute="content" />
          </div>
        </div>
      ))}
    </WidgetTag>
  )
}
