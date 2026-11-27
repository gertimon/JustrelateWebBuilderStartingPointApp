import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const TableWidget = provideWidgetClass('TableWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    content: 'html',
    firstRowHeader: 'boolean',
    firstColumnHeader: 'boolean',
  },
  extractTextAttributes: ['content'],
})
