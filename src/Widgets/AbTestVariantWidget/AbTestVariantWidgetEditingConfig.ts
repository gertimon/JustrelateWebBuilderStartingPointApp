import { provideEditingConfig } from 'scrivito'
import { AbTestVariantWidget } from './AbTestVariantWidgetClass'

provideEditingConfig(AbTestVariantWidget, {
  title: 'A/B test variant',
  attributes: {
    variantName: {
      title: 'Variant name',
      description: 'Shown to editors only, e.g. "A" or "Headline in blue".',
    },
    content: { title: 'Content' },
  },
  properties: ['variantName'],
  initialContent: {
    variantName: 'A',
  },
})
