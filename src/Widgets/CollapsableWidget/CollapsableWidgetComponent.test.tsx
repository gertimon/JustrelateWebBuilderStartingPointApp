import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { PanelWidget } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import 'src/Widgets/PanelWidget/PanelWidgetComponent'
import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import 'src/Widgets/HeadlineWidget/HeadlineWidgetComponent'
import { CollapsableWidget } from './CollapsableWidgetClass'
import { CollapsableWidgetComponent } from './CollapsableWidgetComponent'

function makeWidget(accordion: boolean) {
  const widget = new CollapsableWidget({
    accordion,
    panels: [
      new PanelWidget({
        label: 'Panel 1',
        content: [new HeadlineWidget({ headline: 'Content 1' })],
      }),
      new PanelWidget({
        label: 'Panel 2',
        content: [new HeadlineWidget({ headline: 'Content 2' })],
      }),
    ],
  })
  Page.create({ body: [widget] })
  return widget
}

describe('CollapsableWidgetComponent', () => {
  it('while editing, shows every panel but keeps them collapsed, like live', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget(true)

    render(<CollapsableWidgetComponent widget={widget} />)

    expect(screen.getByRole('button', { name: 'Panel 1' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByRole('button', { name: 'Panel 2' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByText('Content 1')).toBeInTheDocument()
    expect(screen.getByText('Content 2')).toBeInTheDocument()
  })

  it('opens a panel while editing when its header is clicked', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget(true)

    render(<CollapsableWidgetComponent widget={widget} />)

    fireEvent.click(screen.getByRole('button', { name: 'Panel 1' }))

    expect(screen.getByRole('button', { name: 'Panel 1' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('starts with every panel collapsed live', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget(true)

    render(<CollapsableWidgetComponent widget={widget} />)

    expect(
      screen.getByRole('button', { name: 'Panel 1' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.getByRole('button', { name: 'Panel 2' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the other panel when accordion mode is on', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget(true)

    render(<CollapsableWidgetComponent widget={widget} />)

    fireEvent.click(screen.getByRole('button', { name: 'Panel 1' }))
    fireEvent.click(screen.getByRole('button', { name: 'Panel 2' }))

    expect(
      screen.getByRole('button', { name: 'Panel 1' }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.getByRole('button', { name: 'Panel 2' }),
    ).toHaveAttribute('aria-expanded', 'true')
  })

  it('keeps both panels open when accordion mode is off', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget(false)

    render(<CollapsableWidgetComponent widget={widget} />)

    fireEvent.click(screen.getByRole('button', { name: 'Panel 1' }))
    fireEvent.click(screen.getByRole('button', { name: 'Panel 2' }))

    expect(
      screen.getByRole('button', { name: 'Panel 1' }),
    ).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('button', { name: 'Panel 2' }),
    ).toHaveAttribute('aria-expanded', 'true')
  })

  it('toggles a panel closed again when clicked twice', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget(false)

    render(<CollapsableWidgetComponent widget={widget} />)

    const toggle = screen.getByRole('button', { name: 'Panel 1' })
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders nothing live when there are no panels', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = new CollapsableWidget({ panels: [] })
    Page.create({ body: [widget] })

    const { container } = render(<CollapsableWidgetComponent widget={widget} />)

    expect(container).toBeEmptyDOMElement()
  })
})
