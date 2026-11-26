import { Obj, urlFor, extractText } from 'scrivito'
import { truncate } from 'lodash-es'
import { ensureString } from './ensureString'
import { isImage } from 'src/Objs/Image/ImageObjClass'
import { isHomepage } from 'src/Objs/Homepage/HomepageObjClass'

export function getMetadata(page: Obj) {
  const meta = [
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:type', content: isHomepage(page) ? 'website' : 'article' },
    { property: 'og:url', content: urlFor(page) },
  ]
  const extractedText = extractText(page, { length: 330 })

  const language = page.language()
  if (language) meta.push({ property: 'og:locale', content: language })

  const siteName = ensureString(Obj.root()?.get('contentTitle'))
  if (siteName) meta.push({ property: 'og:site_name', content: siteName })

  if (!page.get('robotsIndex')) {
    meta.push({ name: 'robots', content: 'noindex' })
  }

  const description = ensureString(page.get('description'))
  if (description) {
    meta.push({ name: 'description', content: description })
  }

  const ogDescription = ensureString(
    page.get('ogDescription') ||
      truncate(extractedText, { length: 297, separator: /,? +/ }),
  )
  if (ogDescription) {
    meta.push({ property: 'og:description', content: ogDescription })
  }

  const ogImage = imageUrlFor(page.get('ogImage'))

  if (ogImage) meta.push({ property: 'og:image', content: ogImage })

  const ogTitle = ensureString(page.get('ogTitle') || page.get('title'))
  if (ogTitle) meta.push({ property: 'og:title', content: ogTitle })

  return meta
}

function imageUrlFor(obj: unknown) {
  if (isImage(obj) && obj.get('blob')) return obj.contentUrl()
}
