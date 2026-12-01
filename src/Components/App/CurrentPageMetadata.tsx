import { useEffect } from 'react'
import { connect, currentPage, urlFor } from 'scrivito'
import { instanceBaseUrl } from 'src/multiSite/instanceBaseUrl'
import { canonicalUrl } from 'src/utils/canonicalUrl'
import { ensureString } from 'src/utils/ensureString'
import { getMetadata } from 'src/utils/getMetadata'
import { hreflangAlternates } from 'src/utils/hreflangAlternates'

export const CurrentPageMetadata = connect(() => {
  const page = currentPage()
  const lang = page?.language() || 'en'

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  if (!page) return null

  return (
    <>
      <title>{ensureString(page.get('title'))}</title>
      <link rel="canonical" href={withCanonicalOrigin(urlFor(page))} />
      {hreflangAlternates(page).map(({ hreflang, href }) => (
        <link key={href} rel="alternate" hrefLang={hreflang} href={href} />
      ))}
      {getMetadata(page).map(({ name, property, content }) => (
        <meta
          key={name ?? property}
          name={name}
          property={property}
          content={content}
        />
      ))}
    </>
  )
})

// Only rebases URLs on the current instance's own origin, so a site with a
// custom `baseUrl` (see scrivitoSites.ts) keeps pointing at its own domain.
function withCanonicalOrigin(url: string): string {
  const canonical = canonicalUrl()
  if (!canonical) return url

  const base = instanceBaseUrl()
  return url.startsWith(base) ? canonical + url.slice(base.length) : url
}
