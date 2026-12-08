import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const TabWidget = provideWidgetClass('TabWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    panels: ['widgetlist', { only: 'PanelWidget' }],
  },
  extractTextAttributes: ['panels'],
})

export type TabWidgetInstance = InstanceType<typeof TabWidget>
