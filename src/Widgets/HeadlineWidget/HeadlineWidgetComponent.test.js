import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'

// Classes must be registered before getClass() is called
import '../../Objs/Page/PageObjClass'
import './HeadlineWidgetClass'
import { HeadlineWidgetComponent } from './HeadlineWidgetComponent'

// currentPage() is unsupported in inMemory — stub only the language lookup
vi.spyOn(Scrivito, 'currentPage').mockReturnValue({
  language: () => 'de',
  siteId: () => 'de',
})

// Widgets must be saved inside an Obj before widget.get() works
const makeWidget = (attrs) => {
  const widget = new (Scrivito.getClass('HeadlineWidget'))(attrs)
  Scrivito.getClass('Page').create({ body: [widget] })
  return widget
}

describe('HeadlineWidgetComponent', () => {
  it('renders the headline text', () => {
    render(
      <HeadlineWidgetComponent
        widget={makeWidget({ headline: 'Test Headline', style: 'h2' })}
      />,
    )
    expect(screen.getByText('Test Headline')).toBeInTheDocument()
  })

  it('uses h1 tag when style is h1', () => {
    render(
      <HeadlineWidgetComponent
        widget={makeWidget({
          headline: 'Großer Titel',
          style: 'h1',
          level: 'h1',
        })}
      />,
    )
    expect(screen.getByText('Großer Titel').tagName).toBe('H1')
  })

  it('applies align-center class for center alignment', () => {
    render(
      <HeadlineWidgetComponent
        widget={makeWidget({
          headline: 'Zentriert',
          style: 'h2',
          alignment: 'center',
        })}
      />,
    )
    expect(screen.getByText('Zentriert').className).toContain('align-center')
  })
})
