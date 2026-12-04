import { act, fireEvent, render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { ALL_CATEGORY } from 'src/Objs/SearchResults/searchCategories'
import {
  findSearchResultsPage,
  suggestFor,
} from 'src/Objs/SearchResults/searchQuery'
import { NavigationSearch } from './NavigationSearch'

vi.mock('src/Objs/SearchResults/searchQuery', () => ({
  findSearchResultsPage: vi.fn(),
  suggestFor: vi.fn(),
}))

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.useRealTimers()
})

describe('NavigationSearch', () => {
  it('is closed by default', () => {
    render(<NavigationSearch />)

    expect(screen.getByRole('button', { name: 'Open search' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
  })

  it('opens a search field when the toggle is clicked', () => {
    render(<NavigationSearch />)

    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))

    expect(screen.getByRole('search')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Close search' }),
    ).toHaveAttribute('aria-expanded', 'true')
  })

  it('shows suggestions for the typed query after debouncing', async () => {
    vi.useFakeTimers()
    vi.mocked(suggestFor).mockReturnValue(['widgets', 'widget overview'])

    render(<NavigationSearch />)
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'wid' },
    })

    expect(suggestFor).not.toHaveBeenCalled()

    await act(() => vi.runAllTimersAsync())

    expect(suggestFor).toHaveBeenCalledWith('wid', ALL_CATEGORY.objClasses)
    expect(screen.getByRole('button', { name: 'widgets' })).toBeInTheDocument()
  })

  it('does not look up suggestions for a query shorter than 2 characters', async () => {
    vi.useFakeTimers()
    vi.mocked(suggestFor).mockReturnValue([])

    render(<NavigationSearch />)
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'w' },
    })

    await act(() => vi.runAllTimersAsync())

    expect(suggestFor).not.toHaveBeenCalled()
  })

  it('navigates to the search results page and closes on submit', () => {
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)

    render(<NavigationSearch />)
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'widgets' },
    })
    fireEvent.submit(screen.getByRole('search'))

    expect(navigateTo).toHaveBeenCalledWith(findSearchResultsPage, {
      params: { q: 'widgets' },
    })
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open search' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('navigates when the submit button is clicked', () => {
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)

    render(<NavigationSearch />)
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'widgets' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))

    expect(navigateTo).toHaveBeenCalledWith(findSearchResultsPage, {
      params: { q: 'widgets' },
    })
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
  })

  it('navigates and closes when a suggestion is clicked', async () => {
    vi.useFakeTimers()
    const navigateTo = vi
      .spyOn(Scrivito, 'navigateTo')
      .mockReturnValue(undefined)
    vi.mocked(suggestFor).mockReturnValue(['widgets'])

    render(<NavigationSearch />)
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'wid' },
    })
    await act(() => vi.runAllTimersAsync())

    fireEvent.click(screen.getByRole('button', { name: 'widgets' }))

    expect(navigateTo).toHaveBeenCalledWith(findSearchResultsPage, {
      params: { q: 'widgets' },
    })
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
  })
})
