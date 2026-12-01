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
          return (
            <Column
              key={columnWidget.id()}
              columnWidget={columnWidget}
              normalizedColSize={normalizedColSizes[index]!} // normalizedColSizes is guaranteed to have the same length as columns
              isStretch={alignment === 'stretch'}
            />
          )
        })}
      </div>
    </WidgetTag>
  )
})

const Column = connect(function Column({
  columnWidget,
  normalizedColSize,
  isStretch,
}: {
  columnWidget: ColumnWidgetInstance
  normalizedColSize: number
  isStretch: boolean
}) {
  const classNames = [
    'widget',
    'column-widget',
    `col-de-${normalizedColSize}`,
    'col-ta-6',
    'col-12',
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
