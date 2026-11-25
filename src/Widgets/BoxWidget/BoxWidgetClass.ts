import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'
import { backgroundColors } from '../../constants'

export const BoxWidget = provideWidgetClass('BoxWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    backgroundColor: ['enum', { values: backgroundColors }],
    content: 'widgetlist',
  },
  extractTextAttributes: ['content'],
})

export type BoxWidgetInstance = InstanceType<typeof BoxWidget>
