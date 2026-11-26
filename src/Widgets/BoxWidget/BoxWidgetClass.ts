import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'
import { backgroundColors } from 'src/constants'

export const BoxWidget = provideWidgetClass('BoxWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    backgroundColor: ['enum', { values: backgroundColors }],
    content: 'widgetlist',
  },
  extractTextAttributes: ['content'],
})

export type BoxWidgetInstance = InstanceType<typeof BoxWidget>
