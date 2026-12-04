import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { LanguageSwitch } from './LanguageSwitch'

// obj.versionsOnAllSites() relies on Scrivito's Search API, which is
// unsupported in-memory — stub it on the specific instance under test.
function makePage(versions: { language: string; url: string }[]) {
  const page = Page.create({})
  const urlByVersion = new Map<unknown, string>()

  const versionObjs = versions.map(({ language, url }) => {
    const version = Page.create({})
    vi.spyOn(version, 'language').mockReturnValue(language)
    urlByVersion.set(version, url)
    return version
  })

  vi.spyOn(Scrivito, 'urlFor').mockImplementation(
    (obj) => urlByVersion.get(obj) ?? '',
  )
  vi.spyOn(page, 'versionsOnAllSites').mockReturnValue(versionObjs as never)
  vi.spyOn(page, 'language').mockReturnValue(versions[0]?.language ?? null)
  vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)

  return page
}

describe('LanguageSwitch', () => {
  it('renders nothing when there is only one language version', () => {
    makePage([{ language: 'en', url: 'https://example.com/en' }])

    const { container } = render(<LanguageSwitch />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders the current language as plain text and others as links', () => {
    makePage([
      { language: 'en', url: 'https://example.com/en' },
      { language: 'de', url: 'https://example.com/de' },
    ])

    render(<LanguageSwitch />)

    const current = screen.getByText('English')
    expect(current.tagName).toBe('SPAN')
    expect(current).toHaveAttribute('aria-current', 'true')

    const other = screen.getByRole('link', { name: 'Deutsch' })
    expect(other).toHaveAttribute('href', 'https://example.com/de')
  })

  it('falls back to the uppercased language code for an unmapped language', () => {
    makePage([
      { language: 'en', url: 'https://example.com/en' },
      { language: 'xx', url: 'https://example.com/xx' },
    ])

    render(<LanguageSwitch />)

    expect(screen.getByRole('link', { name: 'XX' })).toBeInTheDocument()
  })
})
