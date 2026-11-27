export function parseTable(html: string): HTMLTableElement | null {
  return new DOMParser()
    .parseFromString(html, 'text/html')
    .querySelector('table')
}

export function tableDimensions(table: HTMLTableElement | null) {
  const rows = table ? Array.from(table.rows) : []
  return { rowCount: rows.length, colCount: rows[0]?.cells.length ?? 0 }
}

export function addRow(table: HTMLTableElement): void {
  const colCount = table.rows[0]?.cells.length ?? 1
  const row = table.insertRow(-1)
  for (let i = 0; i < colCount; i++) row.insertCell(-1)
}

export function removeRow(table: HTMLTableElement): void {
  if (table.rows.length <= 1) return
  table.deleteRow(-1)
}

export function addColumn(table: HTMLTableElement): void {
  Array.from(table.rows).forEach((row) => row.insertCell(-1))
}

export function removeColumn(table: HTMLTableElement): void {
  if ((table.rows[0]?.cells.length ?? 0) <= 1) return
  Array.from(table.rows).forEach((row) => row.deleteCell(-1))
}

function replaceCellTag(
  cell: HTMLTableCellElement,
  tagName: 'td' | 'th',
): void {
  if (cell.tagName.toLowerCase() === tagName) return

  const replacement = cell.ownerDocument.createElement(tagName)
  Array.from(cell.attributes).forEach((attribute) =>
    replacement.setAttribute(attribute.name, attribute.value),
  )
  while (cell.firstChild) replacement.appendChild(cell.firstChild)
  cell.replaceWith(replacement)
}

// The top-left cell belongs to both the first row and the first column, so it
// must become/stay a `th` if either option is enabled — applying the two
// options as separate passes would let the later pass revert it.
export function applyHeaderState(
  table: HTMLTableElement,
  firstRowHeader: boolean,
  firstColumnHeader: boolean,
): void {
  Array.from(table.rows).forEach((row, rowIndex) => {
    Array.from(row.cells).forEach((cell, colIndex) => {
      const isHeader =
        (rowIndex === 0 && firstRowHeader) ||
        (colIndex === 0 && firstColumnHeader)
      replaceCellTag(cell, isHeader ? 'th' : 'td')
    })
  })
}

export function withMutatedTable(
  html: string,
  mutate: (table: HTMLTableElement) => void,
): string | null {
  const table = parseTable(html)
  if (!table) return null
  mutate(table)
  return table.outerHTML
}
