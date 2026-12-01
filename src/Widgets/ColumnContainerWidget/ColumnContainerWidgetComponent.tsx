import { provideComponent, ContentTag, WidgetTag, connect } from 'scrivito'
import { ColumnContainerWidget } from './ColumnContainerWidgetClass'
import { ColumnWidgetInstance } from 'src/Widgets/ColumnWidget/ColumnWidgetClass'
import { normalizeColSizes } from './normalizeColSizes'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import './ColumnContainerWidget.scss'

provideComponent(ColumnContainerWidget, ({ widget }) => {
  const columns = widget.get('columns')
  if (!columns.length) return null

  const alignment = widget.get('alignment') || 'start'
  const normalizedColSizes = normalizeColSizes(
    columns as ColumnWidgetInstance[],
  )

  // Override span (out of 12) for every column at that breakpoint, or null
  // for 'keep' (or an unset attribute, for content created before this
  // attribute existed) - which falls through to the next larger breakpoint.
  const tabletOverride = spanOverride(widget.get('columnsTablet'))
  const mobileOverride = spanOverride(widget.get('columnsMobile'))

  const columnsClassNames = [
    'column-container-widget__columns',
    'row',
    `align-items-${alignment}`,
  ]

  return (
    <WidgetTag
      className="widget column-container-widget"
      style={widgetSpacingStyle(widget)}
    >
      {/* Scrivito injects its edit-mode markers as direct children of the
          WidgetTag element, so the grid container has to be this separate
          inner element - otherwise those markers become grid items too and
          break the column layout. */}
      <div className={columnsClassNames.join(' ')}>
        {columns.map((columnWidget: ColumnWidgetInstance, index: number) => {
          const desktopSpan = normalizedColSizes[index]! // normalizedColSizes is guaranteed to have the same length as columns
          const tabletSpan = tabletOverride ?? desktopSpan
          const mobileSpan = mobileOverride ?? tabletSpan

          return (
            <Column
              key={columnWidget.id()}
              columnWidget={columnWidget}
              desktopSpan={desktopSpan}
              tabletSpan={tabletSpan}
              mobileSpan={mobileSpan}
              isStretch={alignment === 'stretch'}
            />
          )
        })}
      </div>
    </WidgetTag>
  )
})

function spanOverride(value: unknown): number | null {
  return typeof value === 'string' && value !== 'keep'
    ? 12 / Number(value)
    : null
}

const Column = connect(function Column({
  columnWidget,
  desktopSpan,
  tabletSpan,
  mobileSpan,
  isStretch,
}: {
  columnWidget: ColumnWidgetInstance
  desktopSpan: number
  tabletSpan: number
  mobileSpan: number
  isStretch: boolean
}) {
  const classNames = [
    'widget',
    'column-widget',
    `col-de-${desktopSpan}`,
    `col-ta-${tabletSpan}`,
    `col-mo-${mobileSpan}`,
  ]

  if (isStretch && columnWidget.get('content').length < 2) {
    classNames.push('column-widget--stretch')
  }

  return (
    <ContentTag
      content={columnWidget}
      attribute="content"
      className={classNames.join(' ')}
      renderEmptyAttribute
    />
  )
})
