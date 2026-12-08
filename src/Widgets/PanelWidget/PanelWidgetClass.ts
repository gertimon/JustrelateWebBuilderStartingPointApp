import { provideWidgetClass } from 'scrivito'

export const PanelWidget = provideWidgetClass('PanelWidget', {
  onlyInside: ['TabWidget', 'CollapsableWidget'],
  attributes: {
    label: 'string',
    content: 'widgetlist',
  },
  extractTextAttributes: ['label', 'content'],
})

export type PanelWidgetInstance = InstanceType<typeof PanelWidget>
