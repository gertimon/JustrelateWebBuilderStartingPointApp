import { Page } from 'src/Objs/Page/PageObjClass'
import { getWithExpiry } from 'src/utils/localStorageWithExpiry'
import { AbTestVariantWidget } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'
import { AbTestWidget } from './AbTestWidgetClass'
import { pickAbTestVariant } from './pickAbTestVariant'

function makeVariants(count: number) {
  const variants = Array.from(
    { length: count },
    (_, index) => new AbTestVariantWidget({ variantName: String(index) }),
  )
  Page.create({ body: [new AbTestWidget({ content: variants })] })
  return variants
}

describe('pickAbTestVariant', () => {
  beforeEach(() => localStorage.clear())

  it('returns undefined when there are no variants', () => {
    expect(pickAbTestVariant('test-1', [])).toBeUndefined()
  })

  it('picks a variant and persists it under the test id', () => {
    const variants = makeVariants(2)

    const picked = pickAbTestVariant('test-1', variants)

    expect(variants).toContain(picked)
    expect(getWithExpiry('abtest:test-1')).toBe(picked?.get('variantName'))
  })

  it('keeps returning the previously picked variant for the same test id', () => {
    const variants = makeVariants(2)

    const first = pickAbTestVariant('test-1', variants)
    const second = pickAbTestVariant('test-1', variants)

    expect(second).toBe(first)
  })

  it('ignores a stored id that no longer matches any variant', () => {
    localStorage.setItem('abtest:test-1', 'unknown-id')
    const variants = makeVariants(2)

    const picked = pickAbTestVariant('test-1', variants)

    expect(variants).toContain(picked)
  })

  it('keeps picking the matching variant by name across independent variant lists', () => {
    const widgetAVariants = makeVariants(2)
    const widgetBVariants = makeVariants(2)

    const pickedInA = pickAbTestVariant('shared-test', widgetAVariants)
    const pickedInB = pickAbTestVariant('shared-test', widgetBVariants)

    expect(pickedInB?.get('variantName')).toBe(pickedInA?.get('variantName'))
  })

  it('falls back to the widget id when the variant has no name', () => {
    const variants = [new AbTestVariantWidget({ variantName: '' })]
    Page.create({ body: [new AbTestWidget({ content: variants })] })

    const picked = pickAbTestVariant('test-1', variants)

    expect(getWithExpiry('abtest:test-1')).toBe(picked?.id())
  })

  it('picks a new variant once the previous assignment has expired', () => {
    vi.useFakeTimers()
    const variants = makeVariants(2)

    const first = pickAbTestVariant('test-1', variants)
    vi.advanceTimersByTime(1000 * 60 * 60 * 24 * 90 + 1)

    expect(getWithExpiry('abtest:test-1')).toBeUndefined()

    const second = pickAbTestVariant('test-1', variants)
    expect(variants).toContain(second)
    expect(first).toBeDefined()

    vi.useRealTimers()
  })
})
