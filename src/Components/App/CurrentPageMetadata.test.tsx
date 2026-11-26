import { render } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { CurrentPageMetadata } from './CurrentPageMetadata'

// hreflangAlternates/getMetadata rely on Scrivito's Search API, which is
// unsupported in-memory — they have their own tests, so stub them here.
vi.mock('src/utils/hreflangAlternates', () => ({
  hreflangAlternates: () => [],
}))
vi.mock('src/utils/getMetadata', () => ({ getMetadata: () => [] }))

// currentPage() and urlFor() are unsupported in-memory — stub both
const makePage = (attrs: Parameters<typeof Page.create>[0]) => {
  const page = Page.create(attrs)
  vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
  vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/my-page')
  return page
}

describe('CurrentPageMetadata', () => {
  it('renders the page title', () => {
    makePage({ title: 'My Page' })

    render(<CurrentPageMetadata />)

    expect(document.querySelector('title')).toHaveTextContent('My Page')
  })

  it('renders a canonical link for the current page', () => {
    makePage({ title: 'My Page' })

    render(<CurrentPageMetadata />)

    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://example.com/my-page',
    )
  })

  it('sets the document language from the page', () => {
    const page = makePage({ title: 'My Page' })
    vi.spyOn(page, 'language').mockReturnValue('de')

    render(<CurrentPageMetadata />)

    expect(document.documentElement.lang).toBe('de')
  })
})
