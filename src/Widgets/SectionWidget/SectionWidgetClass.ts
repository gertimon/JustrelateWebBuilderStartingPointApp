import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'
import { backgroundColors } from 'src/constants'

export const SectionWidget = provideWidgetClass('SectionWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    backgroundColor: ['enum', { values: backgroundColors }],
    content: 'widgetlist',
  },
  extractTextAttributes: ['content'],
})

export type SectionWidgetInstance = InstanceType<typeof SectionWidget>
