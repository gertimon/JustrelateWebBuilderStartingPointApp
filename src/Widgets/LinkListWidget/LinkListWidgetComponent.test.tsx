import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { LinkListWidget } from './LinkListWidgetClass'
import { LinkListWidgetComponent } from './LinkListWidgetComponent'

// Widgets must be saved inside an Obj before widget.get() works
const makeWidget = (attrs: ConstructorParameters<typeof LinkListWidget>[0]) => {
  const widget = new LinkListWidget(attrs)
  Page.create({ body: [widget] })
  return widget
}

describe('LinkListWidgetComponent', () => {
  it('renders a ul by default', () => {
    const { container } = render(
      <LinkListWidgetComponent
        widget={makeWidget({
          links: [new Scrivito.Link({ url: 'https://example.com', title: 'Example' })],
        })}
      />,
    )
    expect(container.querySelector('ul')).toBeInTheDocument()
    expect(container.querySelector('ol')).not.toBeInTheDocument()
  })

  it('renders an ol when listType is ol', () => {
    const { container } = render(
      <LinkListWidgetComponent
        widget={makeWidget({
          links: [new Scrivito.Link({ url: 'https://example.com', title: 'Example' })],
          listType: 'ol',
        })}
      />,
    )
    expect(container.querySelector('ol')).toBeInTheDocument()
    expect(container.querySelector('ul')).not.toBeInTheDocument()
  })

  it('renders one list item per link with its title as text', () => {
    render(
      <LinkListWidgetComponent
        widget={makeWidget({
          links: [
            new Scrivito.Link({ url: 'https://example.com/a', title: 'First link' }),
            new Scrivito.Link({ url: 'https://example.com/b', title: 'Second link' }),
          ],
        })}
      />,
    )
    expect(screen.getByText('First link')).toBeInTheDocument()
    expect(screen.getByText('Second link')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})
