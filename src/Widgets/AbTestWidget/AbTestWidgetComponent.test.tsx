import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { AbTestGroup } from 'src/Objs/AbTestGroup/AbTestGroupObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { setWithExpiry } from 'src/utils/localStorageWithExpiry'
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
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    expect(screen.getByText('Variant A')).toBeInTheDocument()
    expect(screen.getByText('Variant B')).toBeInTheDocument()
  })

  it('renders only one variant live and keeps it sticky', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    const shownA = screen.queryByText('Variant A')
    const shownB = screen.queryByText('Variant B')
    expect(Boolean(shownA) !== Boolean(shownB)).toBe(true)
    expect(localStorage.getItem('abtest:cta-test')).not.toBeNull()
  })

  it('uses the test group id instead of the test name when a test group is set', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const testGroup = AbTestGroup.create({ title: 'Shared test' })
    const widget = new AbTestWidget({
      testName: 'cta-test',
      testGroup,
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

    render(<AbTestWidgetComponent widget={widget} />)

    expect(localStorage.getItem(`abtest:${testGroup.id()}`)).not.toBeNull()
    expect(localStorage.getItem('abtest:cta-test')).toBeNull()
  })

  it('prunes expired entries left over from since-deleted tests on mount', () => {
    vi.useFakeTimers()
    setWithExpiry('abtest:deleted-test', 'A', 1000)
    vi.advanceTimersByTime(1001)
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    expect(localStorage.getItem('abtest:deleted-test')).toBeNull()
    vi.useRealTimers()
  })

  it('does not show editor info to regular visitors', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    vi.spyOn(Scrivito, 'currentEditor').mockReturnValue(null)
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    expect(
      screen.queryByRole('button', { name: 'Switch variant' }),
    ).not.toBeInTheDocument()
  })

  it('shows editors which variant they are in and lets them switch', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    vi.spyOn(Scrivito, 'currentEditor').mockReturnValue(
      {} as unknown as NonNullable<ReturnType<typeof Scrivito.currentEditor>>,
    )
    const widget = makeWidget()

    render(<AbTestWidgetComponent widget={widget} />)

    const shownBefore = screen.queryByText('Variant A')
      ? 'Variant A'
      : 'Variant B'
    const otherVariant = shownBefore === 'Variant A' ? 'Variant B' : 'Variant A'

    fireEvent.click(screen.getByRole('button', { name: 'Switch variant' }))

    expect(screen.queryByText(shownBefore)).not.toBeInTheDocument()
    expect(screen.getByText(otherVariant)).toBeInTheDocument()
  })
})
