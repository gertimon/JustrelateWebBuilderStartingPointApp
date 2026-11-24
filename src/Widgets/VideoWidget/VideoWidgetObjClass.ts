import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'

export const VideoWidget = provideWidgetClass('VideoWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    source: ['reference', { only: ['Video'] }],
    poster: ['reference', { only: ['Image'] }],
    aspectRatio: [
      'enum',
      {
        values: [
          '21-9',
          '16-9',
          '16-10',
          '4-3',
          '1-1',
          '3-4',
          '10-16',
          '9-16',
        ],
      },
    ],
  },
})
