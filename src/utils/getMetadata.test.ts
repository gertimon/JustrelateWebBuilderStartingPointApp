import * as Scrivito from 'scrivito'
import { Homepage } from 'src/Objs/Homepage/HomepageObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { Image } from 'src/Objs/Image/ImageObjClass'
import { getMetadata } from './getMetadata'

// Obj.root() and urlFor() rely on Scrivito's Search API, which is
// unsupported in-memory — stub both for every test.
beforeEach(() => {
  const root = Homepage.create({ title: 'Root' })
  vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
  vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/page')
})

afterEach(() => {
  vi.restoreAllMocks()
})

function metaValue(
  meta: ReturnType<typeof getMetadata>,
  key: 'name' | 'property',
  value: string,
) {
  return meta.find((entry) => entry[key] === value)?.content
}

describe('getMetadata', () => {
  it('includes basic Open Graph and Twitter metadata for a regular page', () => {
    const page = Page.create({ title: 'My Page' })
    vi.spyOn(page, 'language').mockReturnValue('en')

    const meta = getMetadata(page)

    expect(metaValue(meta, 'name', 'twitter:card')).toBe('summary_large_image')
    expect(metaValue(meta, 'property', 'og:type')).toBe('article')
    expect(metaValue(meta, 'property', 'og:url')).toBe(
      'https://example.com/page',
    )
    expect(metaValue(meta, 'property', 'og:locale')).toBe('en')
    expect(metaValue(meta, 'property', 'og:title')).toBe('My Page')
  })

  it('marks the homepage as og:type website', () => {
    const page = Homepage.create({ title: 'Home' })

    expect(metaValue(getMetadata(page), 'property', 'og:type')).toBe('website')
  })

  it('adds a noindex robots tag when robotsIndex is not set', () => {
    const page = Page.create({ title: 'My Page' })

    expect(metaValue(getMetadata(page), 'name', 'robots')).toBe('noindex')
  })

  it('omits the robots tag when robotsIndex is true', () => {
    const page = Page.create({ title: 'My Page', robotsIndex: true })

    expect(metaValue(getMetadata(page), 'name', 'robots')).toBeUndefined()
  })

  it('includes a description meta tag when set', () => {
    const page = Page.create({ title: 'My Page', description: 'A page' })

    expect(metaValue(getMetadata(page), 'name', 'description')).toBe('A page')
  })

  it('omits the description meta tag when not set', () => {
    const page = Page.create({ title: 'My Page' })

    expect(metaValue(getMetadata(page), 'name', 'description')).toBeUndefined()
  })

  it('prefers ogTitle over the page title', () => {
    const page = Page.create({ title: 'My Page', ogTitle: 'Custom title' })

    expect(metaValue(getMetadata(page), 'property', 'og:title')).toBe(
      'Custom title',
    )
  })

  it('prefers ogDescription over the extracted body text', () => {
    const page = Page.create({
      title: 'My Page',
      body: [],
      ogDescription: 'Custom description',
    })

    expect(metaValue(getMetadata(page), 'property', 'og:description')).toBe(
      'Custom description',
    )
  })

  it('omits og:description when there is neither ogDescription nor body text', () => {
    const page = Page.create({ title: 'My Page', body: [] })

    expect(
      metaValue(getMetadata(page), 'property', 'og:description'),
    ).toBeUndefined()
  })

  it('includes og:site_name when the root has a contentTitle', () => {
    const root = Homepage.create({ title: 'Root', contentTitle: 'My Site' })
    vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
    const page = Page.create({ title: 'My Page' })

    expect(metaValue(getMetadata(page), 'property', 'og:site_name')).toBe(
      'My Site',
    )
  })

  it('omits og:site_name when the root has no contentTitle', () => {
    const page = Page.create({ title: 'My Page' })

    expect(
      metaValue(getMetadata(page), 'property', 'og:site_name'),
    ).toBeUndefined()
  })

  it('includes og:image when ogImage has a blob', () => {
    // Obj.get() returns a fresh wrapper per call, so instance-level spies
    // don't stick — mock the class prototype instead.
    vi.spyOn(Image.prototype, 'get').mockImplementation(function (
      this: unknown,
      attribute: string,
    ) {
      return attribute === 'blob' ? true : null
    } as never)
    vi.spyOn(Image.prototype, 'contentUrl').mockReturnValue(
      'https://example.com/image.jpg',
    )

    const ogImage = Image.create({})
    const page = Page.create({ title: 'My Page', ogImage })

    expect(metaValue(getMetadata(page), 'property', 'og:image')).toBe(
      'https://example.com/image.jpg',
    )
  })

  it('omits og:image when ogImage has no blob', () => {
    const ogImage = Image.create({})
    const page = Page.create({ title: 'My Page', ogImage })

    expect(metaValue(getMetadata(page), 'property', 'og:image')).toBeUndefined()
  })
})
