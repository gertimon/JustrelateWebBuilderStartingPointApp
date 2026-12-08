import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { PanelWidget } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import 'src/Widgets/PanelWidget/PanelWidgetComponent'
import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import 'src/Widgets/HeadlineWidget/HeadlineWidgetComponent'
import { TabWidget } from './TabWidgetClass'
import { TabWidgetComponent } from './TabWidgetComponent'

function makeWidget() {
  const widget = new TabWidget({
    panels: [
      new PanelWidget({
        label: 'Tab 1',
        content: [new HeadlineWidget({ headline: 'Content 1' })],
      }),
      new PanelWidget({
        label: 'Tab 2',
        content: [new HeadlineWidget({ headline: 'Content 2' })],
      }),
    ],
  })
  Page.create({ body: [widget] })
  return widget
}

describe('TabWidgetComponent', () => {
  it('while editing, shows every panel but keeps only the first one open, like live', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget()

    render(<TabWidgetComponent widget={widget} />)

    expect(screen.getByRole('button', { name: 'Tab 1' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Tab 2' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getByText('Content 1')).toBeInTheDocument()
    expect(screen.getByText('Content 2')).toBeInTheDocument()
  })

  it('opens a closed panel while editing when its header is clicked', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget()

    render(<TabWidgetComponent widget={widget} />)

    fireEvent.click(screen.getByRole('button', { name: 'Tab 2' }))

    expect(screen.getByRole('button', { name: 'Tab 2' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('shows only the first panel live', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget()

    render(<TabWidgetComponent widget={widget} />)

    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
    expect(screen.getByRole('tabpanel', { name: 'Tab 1' })).toHaveClass(
      'panel-group__item--active',
    )
    expect(screen.getByRole('tabpanel', { name: 'Tab 2' })).not.toHaveClass(
      'panel-group__item--active',
    )
  })

  it('switches the active panel when a tab is clicked', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget()

    render(<TabWidgetComponent widget={widget} />)

    fireEvent.click(screen.getByRole('tab', { name: 'Tab 2' }))

    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('renders nothing live when there are no panels', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = new TabWidget({ panels: [] })
    Page.create({ body: [widget] })

    const { container } = render(<TabWidgetComponent widget={widget} />)

    expect(container).toBeEmptyDOMElement()
  })
})
