import { render } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Page } from 'src/Objs/Page/PageObjClass'
import { Breadcrumb } from './Breadcrumb'

describe('Breadcrumb', () => {
  afterEach(() => vi.restoreAllMocks())

  it('renders nothing when there are no ancestors', () => {
    const page = Page.create({ title: 'Home' })
    vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
    vi.spyOn(page, 'ancestors').mockReturnValue([])

    const { container } = render(<Breadcrumb />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a trail from the root down to the current page', () => {
    const root = Page.create({ title: 'Home' })
    const parent = Page.create({ title: 'Parent' })
    const page = Page.create({ title: 'Current' })
    vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
    vi.spyOn(page, 'ancestors').mockReturnValue([root, parent])
    vi.spyOn(Scrivito, 'urlFor').mockImplementation(
      (target) => `/${(target as Scrivito.Obj).id()}`,
    )

    const { getByText, container } = render(<Breadcrumb />)

    expect(getByText('Home')).toBeInTheDocument()
    expect(getByText('Parent')).toBeInTheDocument()
    expect(getByText('Current')).toBeInTheDocument()

    const json = container.querySelector('script[type="application/ld+json"]')
    const breadcrumbList = JSON.parse(json?.textContent ?? '{}')
    expect(breadcrumbList['@type']).toBe('BreadcrumbList')
    expect(breadcrumbList.itemListElement).toHaveLength(3)
  })
})
