import { provideObjClass } from 'scrivito'
import { defaultPageAttributes } from 'src/Objs/defaultPageAttributes'

export const Homepage = provideObjClass('Homepage', {
  attributes: {
    ...defaultPageAttributes,
    baseUrl: 'stringlist',
    body: ['widgetlist', { only: 'SectionWidget' }],
    contentTitle: 'string',
    footer: ['widgetlist', { only: 'SectionWidget' }],
  },
  extractTextAttributes: ['body', 'footer'],
  onlyAsRoot: true,
})

export type HomepageInstance = InstanceType<typeof Homepage> & {
  objClass(): 'Homepage'
}

export function isHomepage(input: unknown): input is HomepageInstance {
  return input instanceof Homepage
}
