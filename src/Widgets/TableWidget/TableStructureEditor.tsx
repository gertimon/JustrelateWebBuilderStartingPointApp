import {
  canEdit,
  connect,
  isComparisonActive,
  uiContext,
  Widget,
} from 'scrivito'
import './TableStructureEditor.scss'
import {
  addColumn,
  addRow,
  applyHeaderState,
  parseTable,
  removeColumn,
  removeRow,
  tableDimensions,
  withMutatedTable,
} from './tableStructureMutations'

export const TableStructureEditor = connect(function TableStructureEditor({
  widget,
}: {
  widget: Widget
}) {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  const readOnly = !canEdit(widget.obj()) || isComparisonActive()
  const html = (widget.get('content') as string) || ''
  const { rowCount, colCount } = tableDimensions(parseTable(html))
  const firstRowHeader = Boolean(widget.get('firstRowHeader'))
  const firstColumnHeader = Boolean(widget.get('firstColumnHeader'))

  return (
    <div className={`scrivito_${theme} table-structure-editor`}>
      <div className="table-structure-editor-group">
        <span className="table-structure-editor-label">Rows: {rowCount}</span>
        <button
          type="button"
          className="cta bg-success --small"
          title="add a row"
          disabled={readOnly}
          onClick={() => mutate(addRow)}
        >
          +
        </button>
        <button
          type="button"
          className="cta bg-danger --small"
          title="remove the last row"
          disabled={readOnly || rowCount <= 1}
          onClick={() => mutate(removeRow)}
        >
          −
        </button>
      </div>
      <div className="table-structure-editor-group">
        <span className="table-structure-editor-label">
          Columns: {colCount}
        </span>
        <button
          type="button"
          className="cta bg-success --small"
          title="add a column"
          disabled={readOnly}
          onClick={() => mutate(addColumn)}
        >
          +
        </button>
        <button
          type="button"
          className="cta bg-danger --small"
          title="remove the last column"
          disabled={readOnly || colCount <= 1}
          onClick={() => mutate(removeColumn)}
        >
          −
        </button>
      </div>
      <label className="table-structure-editor-checkbox">
        <input
          type="checkbox"
          checked={firstRowHeader}
          disabled={readOnly}
          onChange={() => toggleFirstRowHeader()}
        />
        First row as header
      </label>
      <label className="table-structure-editor-checkbox">
        <input
          type="checkbox"
          checked={firstColumnHeader}
          disabled={readOnly}
          onChange={() => toggleFirstColumnHeader()}
        />
        First column as header
      </label>
    </div>
  )

  function mutate(fn: (table: HTMLTableElement) => void) {
    if (readOnly) return

    const newHtml = withMutatedTable(html, (table) => {
      fn(table)
      applyHeaderState(table, firstRowHeader, firstColumnHeader)
    })
    if (newHtml) widget.update({ content: newHtml })
  }

  function toggleFirstRowHeader() {
    if (readOnly) return

    const next = !firstRowHeader
    const newHtml = withMutatedTable(html, (table) =>
      applyHeaderState(table, next, firstColumnHeader),
    )
    if (newHtml) widget.update({ content: newHtml, firstRowHeader: next })
  }

  function toggleFirstColumnHeader() {
    if (readOnly) return

    const next = !firstColumnHeader
    const newHtml = withMutatedTable(html, (table) =>
      applyHeaderState(table, firstRowHeader, next),
    )
    if (newHtml) widget.update({ content: newHtml, firstColumnHeader: next })
  }
})
