import { provideComponent, ContentTag, WidgetTag, connect } from 'scrivito'
import { ColumnContainerWidget } from './ColumnContainerWidgetClass'
import { ColumnWidgetInstance } from '../ColumnWidget/ColumnWidgetClass'
import { normalizeColSizes } from './normalizeColSizes'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'
import './ColumnContainerWidget.scss'

provideComponent(ColumnContainerWidget, ({ widget }) => {
  const columns = widget.get('columns')
  if (!columns.length) return null

  const alignment = widget.get('alignment') || 'start'
  const layoutMode = widget.get('layoutMode') || 'grid'
  const isFlex = layoutMode === 'flex'
  const isResponsive = !widget.get('disableResponsiveAdaption')

  const normalizedColSizes = isFlex
    ? columns.map(() => 1)
    : normalizeColSizes(columns as ColumnWidgetInstance[])

  const columnsClassNames = [
    'column-container-widget__columns',
    `column-container-widget--align-${alignment}`,
    `column-container-widget--layout-${layoutMode}`,
  ]
  if (!isResponsive) {
    columnsClassNames.push('column-container-widget--responsive-disabled')
  }

  if (isFlex) {
    columnsClassNames.push('column-container-widget--flex-wrapper')
  } else {
    columnsClassNames.push('row')
    if (widget.get('disableGutters')) {
      columnsClassNames.push('column-container-widget--gutters-disabled')
    }
  }

  return (
    <WidgetTag
      className="widget column-container-widget"
      style={widgetSpacingStyle(widget)}
    >
      {/* Scrivito injects its edit-mode markers as direct children of the
          WidgetTag element, so the grid/flex container has to be this
          separate inner element - otherwise those markers become
          grid/flex items too and break the column layout. */}
      <div className={columnsClassNames.join(' ')}>
        {columns.map((columnWidget: ColumnWidgetInstance, index: number) => {
          return (
            <Column
              key={columnWidget.id()}
              columnWidget={columnWidget}
              normalizedColSize={normalizedColSizes[index]!} // normalizedColSizes is guaranteed to have the same length as columns
              isFlex={isFlex}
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
  isFlex,
  isStretch,
}: {
  columnWidget: ColumnWidgetInstance
  normalizedColSize: number
  isFlex: boolean
  isStretch: boolean
}) {
  const classNames = ['widget', 'column-widget']

  if (isFlex) {
    if (columnWidget.get('flexGrow')) {
      classNames.push('column-widget--flex-grow')
    }
    if (isStretch && columnWidget.get('content').length < 2) {
      classNames.push('column-widget--stretch')
    }
  } else {
    classNames.push(`col-${normalizedColSize}`)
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
