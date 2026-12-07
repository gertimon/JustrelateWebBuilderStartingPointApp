import { fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Image } from 'src/Objs/Image/ImageObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { ALL_CATEGORY } from './searchCategories'
import { SearchResultsComponent } from './SearchResultsComponent'
import { SearchResults } from './SearchResultsObjClass'
import { searchResultsFor } from './searchQuery'

vi.mock('./searchQuery', () => ({
  searchResultsFor: vi.fn(),
}))

function mockPageParams(params: Record<string, string>) {
  vi.spyOn(Scrivito, 'currentPageParams').mockReturnValue(params)
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe('SearchResultsComponent', () => {
  it('renders the body widgetlist inside a main element', () => {
    mockPageParams({})
    const page = SearchResults.create({ body: [] })
    const { container } = render(<SearchResultsComponent page={page} />)

    expect(container.querySelector('main#main')).toBeInTheDocument()
  })

  it('shows a no-results message and does not search when there is no "q" parameter', async () => {
    mockPageParams({})
    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(await screen.findByText('No results found.')).toBeInTheDocument()
    expect(searchResultsFor).not.toHaveBeenCalled()
  })

  it('searches the "All" category by default and lists matching results', async () => {
    mockPageParams({ q: 'widgets' })
    const result = Page.create({ title: 'Widgets overview', body: [] })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [result], count: 1 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(
      await screen.findByRole('link', { name: 'Widgets overview' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/1 search results for/)).toBeInTheDocument()
    expect(searchResultsFor).toHaveBeenCalledWith(
      'widgets',
      ALL_CATEGORY.objClasses,
    )
  })

  it('searches the category given in the "category" parameter', async () => {
    mockPageParams({ q: 'widgets', category: 'Downloads' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(await screen.findByText('No results found.')).toBeInTheDocument()
    expect(searchResultsFor).toHaveBeenCalledWith('widgets', ['Download'])
    expect(screen.getByRole('link', { name: 'Downloads' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('falls back to the "All" category for an unknown "category" parameter', async () => {
    mockPageParams({ q: 'widgets', category: 'Nope' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(await screen.findByText('No results found.')).toBeInTheDocument()
    expect(searchResultsFor).toHaveBeenCalledWith(
      'widgets',
      ALL_CATEGORY.objClasses,
    )
  })

  it('shows a no-results message when nothing matches the query', async () => {
    mockPageParams({ q: 'nothing' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(await screen.findByText('No results found.')).toBeInTheDocument()
  })

  it('shows the total result count in the query message', async () => {
    mockPageParams({ q: 'widgets' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 42 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    expect(await screen.findByText(/42 search results for/)).toBeInTheDocument()
  })

  it('links a category tab to the current query with that category selected', async () => {
    mockPageParams({ q: 'widgets' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    await screen.findByText('No results found.')

    expect(screen.getByRole('link', { name: 'Downloads' })).toHaveAttribute(
      'href',
      '?q=widgets&category=Downloads',
    )
    expect(screen.getByRole('link', { name: 'All' })).toHaveAttribute(
      'href',
      '?q=widgets',
    )
  })

  it('navigates to the current page with the clicked category on tab click', async () => {
    mockPageParams({ q: 'widgets', category: 'Downloads' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    await screen.findByText('No results found.')

    fireEvent.click(screen.getByRole('link', { name: 'All' }))

    expect(navigateTo).toHaveBeenCalledWith(page, {
      params: { q: 'widgets', category: null },
    })
  })

  it('does not intercept a modified category tab click', async () => {
    mockPageParams({ q: 'widgets' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    await screen.findByText('No results found.')

    fireEvent.click(screen.getByRole('link', { name: 'Downloads' }), {
      metaKey: true,
    })

    expect(navigateTo).not.toHaveBeenCalled()
  })

  it('renders a binary result as a direct link to its content URL', async () => {
    mockPageParams({ q: 'logo' })
    vi.spyOn(Image.prototype, 'get').mockImplementation(function (
      this: unknown,
      attribute: string,
    ) {
      if (attribute === 'blob') return true
      if (attribute === 'alternativeText') return 'Company logo'
      return null
    } as never)
    vi.spyOn(Image.prototype, 'contentUrl').mockReturnValue(
      'https://example.com/logo.png',
    )
    const result = Image.create({})
    vi.mocked(searchResultsFor).mockReturnValue({ results: [result], count: 1 })

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    const link = await screen.findByRole('link', { name: 'Company logo' })
    expect(link).toHaveAttribute('href', 'https://example.com/logo.png')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('renders results as an image grid for the "Images & Videos" category', async () => {
    mockPageParams({ q: 'logo', category: 'Images & Videos' })
    vi.spyOn(Image.prototype, 'get').mockImplementation(function (
      this: unknown,
      attribute: string,
    ) {
      if (attribute === 'blob') return true
      if (attribute === 'alternativeText') return 'Company logo'
      return null
    } as never)
    vi.spyOn(Image.prototype, 'contentUrl').mockReturnValue(
      'https://example.com/logo.png',
    )
    const result = Image.create({})
    vi.mocked(searchResultsFor).mockReturnValue({ results: [result], count: 1 })

    const page = SearchResults.create({ body: [] })
    const { container } = render(<SearchResultsComponent page={page} />)

    await screen.findByRole('link', { name: 'Company logo' })
    expect(
      container.querySelector('ul.search-results__grid'),
    ).toBeInTheDocument()
    expect(
      container.querySelector('ul.search-results__list'),
    ).not.toBeInTheDocument()
  })

  it('navigates with the new query on search field submit, keeping the category', async () => {
    mockPageParams({ q: 'widgets', category: 'Downloads' })
    vi.mocked(searchResultsFor).mockReturnValue({ results: [], count: 0 })
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)

    const page = SearchResults.create({ body: [] })
    render(<SearchResultsComponent page={page} />)

    await screen.findByText('No results found.')

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'gadgets' },
    })
    fireEvent.submit(screen.getByRole('search'))

    expect(navigateTo).toHaveBeenCalledWith(page, {
      params: { q: 'gadgets', category: 'Downloads' },
    })
  })
})
