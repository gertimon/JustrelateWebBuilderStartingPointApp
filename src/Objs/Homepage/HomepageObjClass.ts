import { provideObjClass } from 'scrivito'
import { defaultPageAttributes } from '../defaultPageAttributes'

export const Homepage = provideObjClass('Homepage', {
  attributes: {
    ...defaultPageAttributes,
    baseUrl: 'stringlist',
    body: ['widgetlist', { only: 'SectionWidget' }],
    contentDescription: 'string',
    contentFormat: 'string',
    contentThumbnail: ['reference', { only: 'Image' }],
    contentTitle: 'string',
    footer: ['widgetlist', { only: 'SectionWidget' }],
  },
  extractTextAttributes: ['body', 'footer'],
  onlyAsRoot: true,
})
