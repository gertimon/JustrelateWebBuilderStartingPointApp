import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'
import { backgroundColors } from '../../constants'

export const SectionWidget = provideWidgetClass('SectionWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    backgroundColor: ['enum', { values: backgroundColors }],
    content: 'widgetlist',
  },
  extractTextAttributes: ['content'],
})

export type SectionWidgetInstance = InstanceType<typeof SectionWidget>
