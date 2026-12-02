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
        'Identifies this test so visitors keep seeing the same variant. Defaults to the widget id. Ignored if a test group is set.',
    },
    testGroup: {
      title: 'Test group',
      description:
        'Links this widget with other A/B test widgets running the same test, so visitors see the same variant everywhere. Takes precedence over "Test name" when set. Make sure the "Variant name" on this widget\'s variants matches the variant names of the other linked widgets.',
    },
    content: { title: 'Variants' },
  },
  properties: ['testName', 'testGroup'],
  propertiesGroups: [
    {
      title: 'Variants',
      properties: ['content'],
      key: 'abt-test-variants',
    },
    ...defaultWidgetPropertiesGroups,
  ],
  initialContent: {
    ...defaultWidgetInitialContent({}),
    content: [
      new AbTestVariantWidget({ variantName: 'A' }),
      new AbTestVariantWidget({ variantName: 'B' }),
    ],
  },
})
