import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const YoutubeVideoWidget = provideWidgetClass('YoutubeVideoWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    youtubeVideoId: 'string',
    aspectRatio: [
      'enum',
      {
        values: ['21-9', '16-9', '16-10', '4-3', '1-1', '3-4', '10-16', '9-16'],
      },
    ],
  },
})
