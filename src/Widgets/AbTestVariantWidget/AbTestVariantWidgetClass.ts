import { provideWidgetClass } from 'scrivito'

export const AbTestVariantWidget = provideWidgetClass('AbTestVariantWidget', {
  onlyInside: 'AbTestWidget',
  attributes: {
    variantName: 'string',
    content: 'widgetlist',
  },
  extractTextAttributes: ['content'],
})

export type AbTestVariantWidgetInstance = InstanceType<
  typeof AbTestVariantWidget
>
