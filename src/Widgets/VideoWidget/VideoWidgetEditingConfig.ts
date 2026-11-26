import { provideEditingConfig } from 'scrivito'
import Thumbnail from './thumbnail.svg'
import { VideoWidget } from './VideoWidgetObjClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(VideoWidget, {
  title: 'Video',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    aspectRatio: {
      title: 'Aspect ratio',
      description: 'Default: HD TV (16:9)',
      values: [
        { value: '21-9', title: 'CinemaScope (21:9)' },
        { value: '16-9', title: 'HD TV (16:9)' },
        { value: '16-10', title: 'Widescreen (16:10)' },
        { value: '4-3', title: 'Traditional TV (4:3)' },
        { value: '1-1', title: 'Square (1:1)' },
        { value: '3-4', title: 'Portrait traditional TV (3:4)' },
        { value: '10-16', title: 'Portrait widescreen (10:16)' },
        { value: '9-16', title: 'Portrait HD TV (9:16)' },
      ],
    },
    source: {
      title: 'Video',
      description:
        'Click to select or upload video. This should be of type video/mp4.',
    },
    poster: {
      title: 'Poster image (optional)',
      description:
        'This poster image is shown, until the video is loaded.' +
        ' Without an poster image, the browser may show the first frame of the video.',
    },
  },
  properties: ['source', 'poster', 'aspectRatio'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    aspectRatio: '16-9',
  },
  validations: [
    [
      'source',
      (source) => {
        if (!source) {
          return { message: 'The video should be set.', severity: 'warning' }
        }
      },
    ],
  ],
})
