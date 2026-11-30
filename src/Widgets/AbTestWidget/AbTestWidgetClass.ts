import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const AbTestWidget = provideWidgetClass('AbTestWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    testName: 'string',
    testGroup: ['reference', { only: 'AbTestGroup' }],
    content: ['widgetlist', { only: 'AbTestVariantWidget' }],
  },
})

export type AbTestWidgetInstance = InstanceType<typeof AbTestWidget>
