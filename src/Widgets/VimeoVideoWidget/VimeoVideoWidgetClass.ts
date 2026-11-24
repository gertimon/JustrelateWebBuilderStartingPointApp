import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'

export const VimeoVideoWidget = provideWidgetClass('VimeoVideoWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    vimeoVideoId: 'string',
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
