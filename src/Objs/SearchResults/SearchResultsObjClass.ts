import { provideObjClass } from 'scrivito'
import { defaultPageAttributes } from 'src/Objs/defaultPageAttributes'

export const SearchResults = provideObjClass('SearchResults', {
  attributes: defaultPageAttributes,
  extractTextAttributes: ['body'],
})
