import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Homepage } from 'src/Objs/Homepage/HomepageObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { LanguageSwitch } from './LanguageSwitch'

type VersionSpec = { language: string; url: string }

// Obj.root()/currentPage()/versionsOnAllSites() rely on Scrivito's Search
// API, which is unsupported in-memory — stub them directly. `siteLanguages`
// models the homepage's versions (the full set the switch should always
// offer); `pageLanguages` (a subset of it, by default all of it) models
// which of those the *current* page itself has a version in.
function setup({
  siteLanguages,
  pageLanguages = siteLanguages.map(({ language }) => language),
  currentLanguage,
}: {
  siteLanguages: VersionSpec[]
  pageLanguages?: string[]
  currentLanguage: string
}) {
  const urlByVersion = new Map<unknown, string>()
  vi.spyOn(Scrivito, 'urlFor').mockImplementation(
    (obj) => urlByVersion.get(obj) ?? '',
  )

  function makeVersion(language: string, url: string) {
    const version = Page.create({})
    vi.spyOn(version, 'language').mockReturnValue(language)
    urlByVersion.set(version, url)
    return version
  }

  const root = Homepage.create({ title: 'Home' })
  const rootVersions = siteLanguages.map(({ language, url }) =>
    makeVersion(language, url),
  )
  vi.spyOn(root, 'versionsOnAllSites').mockReturnValue(rootVersions as never)
  vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)

  const page = Page.create({})
  const pageVersions = siteLanguages
    .filter(({ language }) => pageLanguages.includes(language))
    .map(({ language, url }) => makeVersion(language, `${url}/page`))
  vi.spyOn(page, 'versionsOnAllSites').mockReturnValue(pageVersions as never)
  vi.spyOn(page, 'language').mockReturnValue(currentLanguage)
  vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
}

describe('LanguageSwitch', () => {
  it('renders nothing when the site only has one language', () => {
    setup({
      siteLanguages: [{ language: 'en', url: 'https://example.com/en' }],
      currentLanguage: 'en',
    })

    const { container } = render(<LanguageSwitch />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders the current language as plain text and others as links, with names translated into the current language', () => {
    setup({
      siteLanguages: [
        { language: 'en', url: 'https://example.com/en' },
        { language: 'de', url: 'https://example.com/de' },
      ],
      currentLanguage: 'en',
    })

    render(<LanguageSwitch />)

    const current = screen.getByText('English')
    expect(current.tagName).toBe('SPAN')
    expect(current).toHaveAttribute('aria-current', 'true')

    // Viewed in English (the default/fallback language here), so the German
    // version's name is its English translation, not its endonym "Deutsch".
    const other = screen.getByRole('link', { name: 'German' })
    expect(other).toHaveAttribute('href', 'https://example.com/de/page')
  })

  it("links to the homepage's version when the current page has none in that language", () => {
    setup({
      siteLanguages: [
        { language: 'en', url: 'https://example.com/en' },
        { language: 'de', url: 'https://example.com/de' },
        { language: 'fr', url: 'https://example.com/fr' },
      ],
      pageLanguages: ['en', 'de'],
      currentLanguage: 'en',
    })

    render(<LanguageSwitch />)

    expect(screen.getByRole('link', { name: 'German' })).toHaveAttribute(
      'href',
      'https://example.com/de/page',
    )
    expect(screen.getByRole('link', { name: 'French' })).toHaveAttribute(
      'href',
      'https://example.com/fr',
    )
  })

  it('falls back to the raw translation key when a language has no name translation', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

    setup({
      siteLanguages: [
        { language: 'en', url: 'https://example.com/en' },
        { language: 'xx', url: 'https://example.com/xx' },
      ],
      currentLanguage: 'en',
    })

    render(<LanguageSwitch />)

    expect(
      screen.getByRole('link', { name: 'LanguageName.xx' }),
    ).toBeInTheDocument()
    expect(warn).toHaveBeenCalledWith(
      'Missing translation for key "LanguageName.xx" (language: "en")',
    )
  })
})
