import { Page } from 'src/Objs/Page/PageObjClass'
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
    expect(localStorage.getItem('abtest:test-1')).toBe(picked?.id())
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
})
