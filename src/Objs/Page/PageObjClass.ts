import { defaultPageAttributes } from 'src/Objs/defaultPageAttributes'
import { provideObjClass } from 'scrivito'

export const Page = provideObjClass('Page', {
  attributes: {
    ...defaultPageAttributes,
  },
  extractTextAttributes: ['body'],
})
