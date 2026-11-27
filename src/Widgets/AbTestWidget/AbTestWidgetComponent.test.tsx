import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { AbTestVariantWidget } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'
import 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetComponent'
import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import 'src/Widgets/HeadlineWidget/HeadlineWidgetComponent'
import { AbTestWidget } from './AbTestWidgetClass'
import { AbTestWidgetComponent } from './AbTestWidgetComponent'

vi.spyOn(Scrivito, 'currentPage').mockReturnValue({
  language: () => 'de',
  siteId: () => 'de',
} as unknown as Scrivito.Obj)

afterEach(() => localStorage.clear())

function makeWidget() {
  const widget = new AbTestWidget({
    testName: 'cta-test',
    content: [
      new AbTestVariantWidget({
        variantName: 'A',
        content: [new HeadlineWidget({ headline: 'Variant A' })],
      }),
      new AbTestVariantWidget({
        variantName: 'B',
        content: [new HeadlineWidget({ headline: 'Variant B' })],
      }),
    ],
  })
  Page.create({ body: [widget] })
  return widget
}

describe('AbTestWidgetComponent', () => {
  it('renders every variant while editing', () => {
    vi.spyOn(Scrivito, 'currentEditor').mockReturnValue(
      {} as ReturnType<typeof Scrivito.currentEditor>,
    )
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    expect(screen.getByText('Variant A')).toBeInTheDocument()
    expect(screen.getByText('Variant B')).toBeInTheDocument()
  })

  it('renders only one variant live and keeps it sticky', () => {
    vi.spyOn(Scrivito, 'currentEditor').mockReturnValue(null)
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    const shownA = screen.queryByText('Variant A')
    const shownB = screen.queryByText('Variant B')
    expect(Boolean(shownA) !== Boolean(shownB)).toBe(true)
    expect(localStorage.getItem('abtest:cta-test')).not.toBeNull()
  })
})
