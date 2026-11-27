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

const TABLE_2X2 =
  '<table class="table"><tbody><tr><td>A</td><td>B</td></tr><tr><td>C</td><td>D</td></tr></tbody></table>'

describe('tableStructureMutations', () => {
  it('reads row/column dimensions', () => {
    expect(tableDimensions(parseTable(TABLE_2X2))).toEqual({
      rowCount: 2,
      colCount: 2,
    })
  })

  it('addRow appends a row with the same number of cells', () => {
    const html = withMutatedTable(TABLE_2X2, addRow)
    const table = parseTable(html as string)
    expect(tableDimensions(table)).toEqual({ rowCount: 3, colCount: 2 })
  })

  it('addColumn adds a cell to every row', () => {
    const html = withMutatedTable(TABLE_2X2, addColumn)
    const table = parseTable(html as string)
    expect(tableDimensions(table)).toEqual({ rowCount: 2, colCount: 3 })
  })

  it('removeRow removes the last row and preserves remaining content', () => {
    const html = withMutatedTable(TABLE_2X2, removeRow)
    const table = parseTable(html as string)
    expect(tableDimensions(table)).toEqual({ rowCount: 1, colCount: 2 })
    expect(table?.rows[0]?.cells[0]?.textContent).toBe('A')
  })

  it('removeColumn removes the last cell of every row', () => {
    const html = withMutatedTable(TABLE_2X2, removeColumn)
    const table = parseTable(html as string)
    expect(tableDimensions(table)).toEqual({ rowCount: 2, colCount: 1 })
    expect(table?.rows[1]?.cells[0]?.textContent).toBe('C')
  })

  it('removeRow is a no-op when there is only one row', () => {
    const singleRow = '<table><tbody><tr><td>A</td></tr></tbody></table>'
    const html = withMutatedTable(singleRow, removeRow)
    expect(tableDimensions(parseTable(html as string))).toEqual({
      rowCount: 1,
      colCount: 1,
    })
  })

  it('removeColumn is a no-op when there is only one column', () => {
    const singleColumn = '<table><tbody><tr><td>A</td></tr></tbody></table>'
    const html = withMutatedTable(singleColumn, removeColumn)
    expect(tableDimensions(parseTable(html as string))).toEqual({
      rowCount: 1,
      colCount: 1,
    })
  })

  it('withMutatedTable returns null when there is no table', () => {
    expect(withMutatedTable('<div>no table here</div>', addRow)).toBeNull()
  })

  it('applyHeaderState(true, false) converts the first row to th, preserving content', () => {
    const html = withMutatedTable(TABLE_2X2, (table) =>
      applyHeaderState(table, true, false),
    )
    const table = parseTable(html as string)
    expect(table?.rows[0]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[0]?.cells[1]?.tagName).toBe('TH')
    expect(table?.rows[0]?.cells[0]?.textContent).toBe('A')
    expect(table?.rows[1]?.cells[0]?.tagName).toBe('TD')
  })

  it('applyHeaderState(false, false) converts a header row back to td', () => {
    const headerTable =
      '<table><tbody><tr><th>A</th><th>B</th></tr></tbody></table>'
    const html = withMutatedTable(headerTable, (table) =>
      applyHeaderState(table, false, false),
    )
    const table = parseTable(html as string)
    expect(table?.rows[0]?.cells[0]?.tagName).toBe('TD')
    expect(table?.rows[0]?.cells[0]?.textContent).toBe('A')
  })

  it('applyHeaderState(false, true) converts the first cell of every row to th', () => {
    const html = withMutatedTable(TABLE_2X2, (table) =>
      applyHeaderState(table, false, true),
    )
    const table = parseTable(html as string)
    expect(table?.rows[0]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[1]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[0]?.cells[1]?.tagName).toBe('TD')
    expect(table?.rows[1]?.cells[0]?.textContent).toBe('C')
  })

  it('applyHeaderState(true, true) makes the top-left cell th for both reasons', () => {
    const html = withMutatedTable(TABLE_2X2, (table) =>
      applyHeaderState(table, true, true),
    )
    const table = parseTable(html as string)
    expect(table?.rows[0]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[0]?.cells[1]?.tagName).toBe('TH')
    expect(table?.rows[1]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[1]?.cells[1]?.tagName).toBe('TD')
  })

  it('switching from column-header to row-header keeps the top-left cell as th', () => {
    // Regression test: applying the two options as separate sequential passes
    // let the second pass revert the shared top-left cell.
    const columnHeaderTable = withMutatedTable(TABLE_2X2, (table) =>
      applyHeaderState(table, false, true),
    ) as string

    const html = withMutatedTable(columnHeaderTable, (table) =>
      applyHeaderState(table, true, false),
    )
    const table = parseTable(html as string)
    expect(table?.rows[0]?.cells[0]?.tagName).toBe('TH')
    expect(table?.rows[0]?.cells[0]?.textContent).toBe('A')
    expect(table?.rows[1]?.cells[0]?.tagName).toBe('TD')
  })
})
