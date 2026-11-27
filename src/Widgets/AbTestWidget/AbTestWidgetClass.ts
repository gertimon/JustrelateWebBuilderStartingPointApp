import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const AbTestWidget = provideWidgetClass('AbTestWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    testName: 'string',
    content: ['widgetlist', { only: 'AbTestVariantWidget' }],
  },
})

export type AbTestWidgetInstance = InstanceType<typeof AbTestWidget>
