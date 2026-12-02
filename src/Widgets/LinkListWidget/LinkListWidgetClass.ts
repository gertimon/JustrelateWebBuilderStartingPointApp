import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const LinkListWidget = provideWidgetClass('LinkListWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    links: 'linklist',
    listType: ['enum', { values: ['ul', 'ol'] }],
  },
})

export type LinkListWidgetInstance = InstanceType<typeof LinkListWidget>
