import { provideObjClass } from 'scrivito'
import { defaultPageAttributes } from '../defaultPageAttributes'

export const Homepage = provideObjClass('Homepage', {
  attributes: {
    ...defaultPageAttributes,
    baseUrl: 'stringlist',
    body: 'widgetlist',
    contentDescription: 'string',
    contentFormat: 'string',
    contentThumbnail: ['reference', { only: 'Image' }],
    contentTitle: 'string',
  },
  extractTextAttributes: ['body'],
  onlyAsRoot: true,
})
