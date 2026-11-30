import { Page } from 'src/Objs/Page/PageObjClass'
import { SchemaWidget, SchemaWidgetInstance } from './SchemaWidgetClass'
import { schemaWidgetValidations } from './schemaWidgetValidations'

type ValidationResult = { message: string; severity: string } | null
type Validator = (
  value: unknown,
  options: { widget: SchemaWidgetInstance },
) => ValidationResult

function validatorFor(name: string): Validator {
  const entry = schemaWidgetValidations.find(([n]) => n === name)
  if (!entry) throw new Error(`No validation registered for "${name}"`)
  return entry[1] as Validator
}

function makeWidget(attrs: Record<string, unknown>) {
  const widget = new SchemaWidget(attrs)
  Page.create({ body: [widget] })
  return widget
}

describe('email', () => {
  const validate = validatorFor('email')

  it('passes when empty', () => {
    expect(validate('', { widget: makeWidget({}) })).toBeNull()
  })

  it('errors on an invalid address', () => {
    expect(validate('not-an-email', { widget: makeWidget({}) })?.severity).toBe(
      'error',
    )
  })

  it('passes a valid address', () => {
    expect(validate('a@b.com', { widget: makeWidget({}) })).toBeNull()
  })
})

describe('telephone', () => {
  const validate = validatorFor('telephone')

  it('warns on an invalid number', () => {
    expect(validate('abc', { widget: makeWidget({}) })?.severity).toBe(
      'warning',
    )
  })

  it('passes a valid number', () => {
    expect(validate('+49 7131 504-0', { widget: makeWidget({}) })).toBeNull()
  })
})

describe('start', () => {
  const validate = validatorFor('start')

  it('errors when an Event has no start date', () => {
    const widget = makeWidget({ type: 'Event' })
    expect(validate(null, { widget })?.severity).toBe('error')
  })

  it('is irrelevant for other types', () => {
    const widget = makeWidget({ type: 'Person' })
    expect(validate(null, { widget })).toBeNull()
  })

  it('passes when set', () => {
    const widget = makeWidget({ type: 'Event' })
    expect(validate(new Date(), { widget })).toBeNull()
  })
})

describe('end', () => {
  const validate = validatorFor('end')

  it('errors when the end date is before the start date', () => {
    const widget = makeWidget({
      type: 'Event',
      start: new Date('2026-06-02'),
    })
    expect(
      validate(new Date('2026-06-01'), { widget })?.severity,
    ).toBe('error')
  })

  it('passes when the end date is after the start date', () => {
    const widget = makeWidget({
      type: 'Event',
      start: new Date('2026-06-01'),
    })
    expect(validate(new Date('2026-06-02'), { widget })).toBeNull()
  })

  it('passes when either date is missing', () => {
    const widget = makeWidget({ type: 'Event' })
    expect(validate(new Date(), { widget })).toBeNull()
  })

  it('is irrelevant for other types', () => {
    const widget = makeWidget({
      type: 'Person',
      start: new Date('2026-06-02'),
    })
    expect(validate(new Date('2026-06-01'), { widget })).toBeNull()
  })
})

describe('JobPosting requirements', () => {
  it('requires datePosted', () => {
    const widget = makeWidget({ type: 'JobPosting' })
    expect(validatorFor('datePosted')(null, { widget })?.severity).toBe(
      'error',
    )
  })

  it('requires organizationName', () => {
    const widget = makeWidget({ type: 'JobPosting' })
    expect(
      validatorFor('organizationName')('', { widget })?.severity,
    ).toBe('error')
  })

  it('recommends validThrough as a warning', () => {
    const widget = makeWidget({ type: 'JobPosting' })
    expect(validatorFor('validThrough')(null, { widget })?.severity).toBe(
      'warning',
    )
  })

  it('does not apply to other types', () => {
    const widget = makeWidget({ type: 'Person' })
    expect(validatorFor('datePosted')(null, { widget })).toBeNull()
  })
})

describe('Product price', () => {
  it('warns when missing', () => {
    const widget = makeWidget({ type: 'Product' })
    expect(validatorFor('price')(null, { widget })?.severity).toBe('warning')
  })

  it('passes when set', () => {
    const widget = makeWidget({ type: 'Product' })
    expect(validatorFor('price')(42, { widget })).toBeNull()
  })
})

describe('Review requirements', () => {
  it('requires ratingValue and authorName', () => {
    const widget = makeWidget({ type: 'Review' })
    expect(validatorFor('ratingValue')(null, { widget })?.severity).toBe(
      'error',
    )
    expect(validatorFor('authorName')(null, { widget })?.severity).toBe(
      'error',
    )
  })
})

describe('LocalBusiness streetAddress', () => {
  it('warns when missing', () => {
    const widget = makeWidget({ type: 'LocalBusiness' })
    expect(validatorFor('streetAddress')(null, { widget })?.severity).toBe(
      'warning',
    )
  })
})

describe('faqItems', () => {
  const validate = validatorFor('faqItems')

  it('errors when an FAQPage has no items', () => {
    const widget = makeWidget({ type: 'FAQPage' })
    expect(validate([], { widget })?.severity).toBe('error')
  })

  it('is irrelevant for other types', () => {
    const widget = makeWidget({ type: 'Person' })
    expect(validate([], { widget })).toBeNull()
  })
})
