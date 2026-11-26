import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const TextWidget = provideWidgetClass('TextWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    alignment: ['enum', { values: ['left', 'center', 'right'] }],
    text: 'html',
  },
  extractTextAttributes: ['text'],
})
