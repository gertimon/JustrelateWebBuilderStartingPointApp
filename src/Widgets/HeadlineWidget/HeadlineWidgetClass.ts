import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const HeadlineWidget = provideWidgetClass('HeadlineWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    alignment: ['enum', { values: ['left', 'center', 'right'] }],
    headline: 'string',
    level: ['enum', { values: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div'] }],
    style: [
      'enum',
      {
        values: [
          'display-1',
          'display-2',
          'display-3',
          'display-4',
          'display-5',
          'display-6',
          'h1',
          'h2',
          'h3',
          'h4',
          'h5',
          'h6',
          'label-headline',
          'label-subtitle',
        ],
      },
    ],
    uppercase: 'boolean',
    anchor: 'string',
  },
  extractTextAttributes: ['headline'],
})
