import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { hreflangAlternates } from './hreflangAlternates'

// obj.versionsOnAllSites() relies on Scrivito's Search API, which is
// unsupported in-memory — stub it on the specific instance under test.
function makePage(
  versions: { language: string; url: string; robotsIndex?: boolean }[],
) {
  const page = Page.create({})
  const urlByVersion = new Map<unknown, string>()

  const versionObjs = versions.map(({ language, url, robotsIndex }) => {
    const version = Page.create({ robotsIndex })
    vi.spyOn(version, 'language').mockReturnValue(language)
    urlByVersion.set(version, url)
    return version
  })

  vi.spyOn(Scrivito, 'urlFor').mockImplementation(
    (obj) => urlByVersion.get(obj) ?? '',
  )
  vi.spyOn(page, 'versionsOnAllSites').mockReturnValue(versionObjs as never)
  return page
}

describe('hreflangAlternates', () => {
  it('returns no alternates when there is only one language version', () => {
    const page = makePage([{ language: 'en', url: 'https://example.com/en' }])

    expect(hreflangAlternates(page)).toEqual([])
  })

  it('returns an alternate for each language version', () => {
    const page = makePage([
      { language: 'en', url: 'https://example.com/en' },
      { language: 'de', url: 'https://example.com/de' },
    ])

    expect(hreflangAlternates(page)).toEqual([
      { hreflang: 'en', href: 'https://example.com/en' },
      { hreflang: 'de', href: 'https://example.com/de' },
    ])
  })

  it('excludes non-indexed versions when excludeNoindex is set', () => {
    const page = makePage([
      { language: 'en', url: 'https://example.com/en', robotsIndex: true },
      { language: 'de', url: 'https://example.com/de', robotsIndex: true },
      { language: 'fr', url: 'https://example.com/fr', robotsIndex: false },
    ])

    expect(hreflangAlternates(page, { excludeNoindex: true })).toEqual([
      { hreflang: 'en', href: 'https://example.com/en' },
      { hreflang: 'de', href: 'https://example.com/de' },
    ])
  })

  it('keeps non-indexed versions by default', () => {
    const page = makePage([
      { language: 'en', url: 'https://example.com/en', robotsIndex: true },
      { language: 'de', url: 'https://example.com/de', robotsIndex: false },
    ])

    expect(hreflangAlternates(page)).toHaveLength(2)
  })
})
