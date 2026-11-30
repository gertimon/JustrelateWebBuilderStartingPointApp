import { provideEditingConfig } from 'scrivito'
import { FaqItemWidget } from './FaqItemWidgetClass'

provideEditingConfig(FaqItemWidget, {
  title: 'FAQ item',
  hideInSelectionDialogs: true,
  attributes: {
    question: {
      description: 'The question, e.g. "What is schema.org?"',
    },
    answer: {
      description: 'The answer to the question, as plain text.',
    },
  },
  properties: ['question', 'answer'],
})
