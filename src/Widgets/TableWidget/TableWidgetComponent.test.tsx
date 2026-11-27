import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { TableWidget } from './TableWidgetClass'
import { TableWidgetComponent } from './TableWidgetComponent'

// currentPage() is unsupported in inMemory — stub only the language lookup
vi.spyOn(Scrivito, 'currentPage').mockReturnValue({
  language: () => 'de',
  siteId: () => 'de',
} as unknown as Scrivito.Obj)

// Widgets must be saved inside an Obj before widget.get() works
const makeWidget = (attrs: ConstructorParameters<typeof TableWidget>[0]) => {
  const widget = new TableWidget(attrs)
  Page.create({ body: [widget] })
  return widget
}

describe('TableWidgetComponent', () => {
  it('renders the stored table HTML', () => {
    render(
      <TableWidgetComponent
        widget={makeWidget({
          content:
            '<table class="table"><tbody><tr><td>A</td><td>B</td></tr></tbody></table>',
        })}
      />,
    )

    expect(document.querySelector('table.table')).toBeInTheDocument()
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })
})
