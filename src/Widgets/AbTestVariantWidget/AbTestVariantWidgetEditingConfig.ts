import { provideEditingConfig } from 'scrivito'
import { AbTestGroupInstance } from 'src/Objs/AbTestGroup/AbTestGroupObjClass'
import { AbTestWidgetInstance } from 'src/Widgets/AbTestWidget/AbTestWidgetClass'
import { AbTestVariantWidget } from './AbTestVariantWidgetClass'
import { variantNameValidation } from './variantNameValidation'

provideEditingConfig(AbTestVariantWidget, {
  title: 'A/B test variant',
  attributes: {
    variantName: {
      title: 'Variant name',
      description:
        'E.g. "A" or "Headline in blue". Must be unique within this widget, and should match the variant names used on other A/B test widgets sharing the same test group, so visitors see the same variant consistently.',
    },
    content: { title: 'Content' },
  },
  properties: ['variantName'],
  initialContent: {
    variantName: 'A',
  },
  validations: [
    [
      'variantName',
      (rawVariantName, { widget }) => {
        const abTestWidget = widget.container() as AbTestWidgetInstance
        const testGroup = abTestWidget.get('testGroup') as
          AbTestGroupInstance | undefined
        return variantNameValidation(rawVariantName as string, testGroup)
      },
    ],
  ],
})
