import { useEffect, useState } from 'react'
import { provideComponent, ContentTag, WidgetTag, Widget } from 'scrivito'
import { ChevronDownIcon } from 'src/Components/Elements/Icons'
import { TabWidget } from 'src/Widgets/TabWidget/TabWidgetClass'
import { PanelWidget, PanelWidgetInstance } from './PanelWidgetClass'

// Rendered only while editing: TabWidgetComponent/CollapsableWidgetComponent
// read the "panels" widgetlist directly and build their own interactive
// markup for the live site, bypassing this component entirely - see
// `isInPlaceEditingActive` in both. This component gives editors the
// standard way to add/remove/reorder panels, while looking like the live
// site: closed by default, except a TabWidget's first panel, which is the
// one shown live by default.
export const PanelWidgetComponent = ({ widget }: { widget: Widget }) => {
  const panel = widget as PanelWidgetInstance
  const [isOpen, setIsOpen] = useState(false)

  // widget.container() is only allowed outside of rendering, so the
  // "first panel of a TabWidget" check has to happen in an effect instead
  // of directly in the render body.
  useEffect(() => {
    const container = panel.container()
    const isFirstTabPanel =
      container instanceof TabWidget &&
      (container.get('panels') as PanelWidgetInstance[])[0]?.id() ===
        panel.id()
    if (isFirstTabPanel) setIsOpen(true)
  }, [panel])

  return (
    <WidgetTag className="widget panel-widget panel-group__item">
      <button
        type="button"
        aria-expanded={isOpen}
        className="panel-group__header"
        onClick={() => setIsOpen((open) => !open)}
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
        className={
          isOpen
            ? 'panel-group__body panel-group__body--open'
            : 'panel-group__body'
        }
      >
        <div className="panel-group__body-inner">
          <div className="panel-group__content">
            <ContentTag
              content={panel}
              attribute="content"
              renderEmptyAttribute
            />
          </div>
        </div>
      </div>
    </WidgetTag>
  )
}
provideComponent(PanelWidget, PanelWidgetComponent)
