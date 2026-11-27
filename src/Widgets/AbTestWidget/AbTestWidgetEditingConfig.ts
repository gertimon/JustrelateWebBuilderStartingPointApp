import { provideEditingConfig } from 'scrivito'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'
import { AbTestVariantWidget } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'
import { AbTestWidget } from './AbTestWidgetClass'

provideEditingConfig(AbTestWidget, {
  title: 'A/B test',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    testName: {
      title: 'Test name',
      description:
        'Identifies this test so visitors keep seeing the same variant. Defaults to the widget id.',
    },
    content: { title: 'Variants' },
  },
  properties: ['testName'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    content: [
      new AbTestVariantWidget({ variantName: 'A' }),
      new AbTestVariantWidget({ variantName: 'B' }),
    ],
  },
})
