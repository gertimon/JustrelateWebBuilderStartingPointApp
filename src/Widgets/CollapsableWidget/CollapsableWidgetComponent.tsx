import { useState } from 'react'
import {
  provideComponent,
  ContentTag,
  WidgetTag,
  Widget,
  isInPlaceEditingActive,
} from 'scrivito'
import { ChevronDownIcon } from 'src/Components/Elements/Icons'
import { PanelWidgetInstance } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { CollapsableWidget } from './CollapsableWidgetClass'

export const CollapsableWidgetComponent = ({ widget }: { widget: Widget }) => {
  const panels = widget.get('panels') as PanelWidgetInstance[]

  if (isInPlaceEditingActive()) {
    return (
      <WidgetTag
        className="widget collapsable-widget panel-group panel-group--accordion"
        style={widgetSpacingStyle(widget)}
      >
        <ContentTag content={widget} attribute="panels" renderEmptyAttribute />
      </WidgetTag>
    )
  }

  if (panels.length === 0) return null

  return (
    <Collapsable
      widget={widget}
      panels={panels}
      accordion={Boolean(widget.get('accordion'))}
    />
  )
}
provideComponent(CollapsableWidget, CollapsableWidgetComponent)

function Collapsable({
  widget,
  panels,
  accordion,
}: {
  widget: Widget
  panels: PanelWidgetInstance[]
  accordion: boolean
}) {
  const [openIds, setOpenIds] = useState<string[]>([])

  function toggle(id: string) {
    setOpenIds((current) => {
      const isOpen = current.includes(id)
      if (accordion) return isOpen ? [] : [id]
      return isOpen ? current.filter((openId) => openId !== id) : [...current, id]
    })
  }

  return (
    <WidgetTag
      className="widget collapsable-widget panel-group panel-group--accordion"
      style={widgetSpacingStyle(widget)}
    >
      {panels.map((panel) => {
        const id = panel.id()
        const isOpen = openIds.includes(id)

        return (
          <div className="panel-group__item" key={id}>
            <button
              type="button"
              id={`header-${id}`}
              aria-expanded={isOpen}
              aria-controls={`body-${id}`}
              className="panel-group__header"
              onClick={() => toggle(id)}
            >
              <span className="panel-group__label">
                {(panel.get('label') as string) || 'Panel'}
              </span>
              <ChevronDownIcon
                className={
                  isOpen
                    ? 'panel-group__icon panel-group__icon--open'
                    : 'panel-group__icon'
                }
              />
            </button>
            <div
              id={`body-${id}`}
              role="region"
              aria-labelledby={`header-${id}`}
              className={
                isOpen
                  ? 'panel-group__body panel-group__body--open'
                  : 'panel-group__body'
              }
            >
              <div className="panel-group__body-inner">
                <div className="panel-group__content">
                  <ContentTag content={panel} attribute="content" />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </WidgetTag>
  )
}
