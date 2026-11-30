import { isValidEmail, isValidPhoneNumber } from 'src/utils/validations'
import { SchemaWidgetInstance } from './SchemaWidgetClass'

type ValidationResultObject = {
  message: string
  severity: 'error' | 'warning' | 'info'
}

type ValidationOptions = { widget: SchemaWidgetInstance }

function requiredFor(
  type: string,
  message: string,
  severity: ValidationResultObject['severity'] = 'error',
) {
  return (
    value: unknown,
    { widget }: ValidationOptions,
  ): ValidationResultObject | null => {
    if (widget.get('type') !== type) return null
    if (value) return null
    return { message, severity }
  }
}

export const schemaWidgetValidations = [
  [
    'email',
    (email: unknown) => {
      if (!email || isValidEmail(email as string)) return null
      return { message: 'Not a valid e-mail address.', severity: 'error' }
    },
  ],
  [
    'telephone',
    (telephone: unknown) => {
      if (!telephone || isValidPhoneNumber(telephone as string)) return null
      return { message: 'Not a valid phone number.', severity: 'warning' }
    },
  ],
  ['start', requiredFor('Event', 'An event needs a start date.')],
  [
    'end',
    (end: unknown, { widget }: ValidationOptions) => {
      if (widget.get('type') !== 'Event') return null
      const start = widget.get('start')
      if (!end || !start || (end as Date) >= start) return null
      return {
        message: 'The end date must be after the start date.',
        severity: 'error',
      }
    },
  ],
  [
    'datePosted',
    requiredFor('JobPosting', 'A job posting needs a date posted.'),
  ],
  [
    'organizationName',
    requiredFor(
      'JobPosting',
      'A job posting needs a hiring organization name.',
    ),
  ],
  [
    'validThrough',
    requiredFor(
      'JobPosting',
      'Google ignores job postings without a validThrough date.',
      'warning',
    ),
  ],
  [
    'price',
    requiredFor(
      'Product',
      'Products without a price are usually ignored by Google rich results.',
      'warning',
    ),
  ],
  ['ratingValue', requiredFor('Review', 'A review needs a rating value.')],
  ['authorName', requiredFor('Review', 'A review needs an author name.')],
  [
    'streetAddress',
    requiredFor(
      'LocalBusiness',
      'A local business should include a street address.',
      'warning',
    ),
  ],
  [
    'faqItems',
    (faqItems: unknown, { widget }: ValidationOptions) => {
      if (widget.get('type') !== 'FAQPage') return null
      if (Array.isArray(faqItems) && faqItems.length > 0) return null
      return {
        message: 'An FAQ page needs at least one question.',
        severity: 'error',
      }
    },
  ],
] as const
