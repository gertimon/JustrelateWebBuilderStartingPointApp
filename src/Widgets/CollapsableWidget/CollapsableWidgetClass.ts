import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const CollapsableWidget = provideWidgetClass('CollapsableWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    panels: ['widgetlist', { only: 'PanelWidget' }],
    accordion: 'boolean',
  },
  extractTextAttributes: ['panels'],
})

export type CollapsableWidgetInstance = InstanceType<typeof CollapsableWidget>
