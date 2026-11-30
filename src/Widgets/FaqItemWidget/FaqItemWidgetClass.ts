import { provideWidgetClass } from 'scrivito'

export const FaqItemWidget = provideWidgetClass('FaqItemWidget', {
  onlyInside: 'SchemaWidget',
  attributes: {
    question: 'string',
    answer: 'string',
  },
})

export type FaqItemWidgetInstance = InstanceType<typeof FaqItemWidget>
