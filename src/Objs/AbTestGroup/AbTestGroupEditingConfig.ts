import { provideEditingConfig } from 'scrivito'
import { AbTestGroup } from './AbTestGroupObjClass'

provideEditingConfig(AbTestGroup, {
  title: 'A/B test group',
  attributes: {
    title: {
      title: 'Title',
      description: 'Helps editors identify this test group.',
    },
    variantNames: {
      title: 'Variant names',
      description:
        'The variant names used by every A/B test widget that is linked to this group, e.g. "A", "B". Keep these in sync with the "Variant name" set on each widget\'s variants.',
    },
  },
  properties: ['title', 'variantNames'],
})
