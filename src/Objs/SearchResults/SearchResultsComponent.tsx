import { MouseEvent, useEffect, useState } from 'react'
import {
  connect,
  ContentTag,
  currentPageParams,
  load,
  navigateTo,
  Obj,
  provideComponent,
} from 'scrivito'
import { useTranslate } from 'src/Localization/useTranslate'
import { ensureString } from 'src/utils/ensureString'
import { SearchResultsImageGrid } from './SearchResultsImageGrid'
import { SearchResultsListItem } from './SearchResultsListItem'
import {
  ALL_CATEGORY,
  IMAGES_AND_VIDEOS,
  SEARCH_CATEGORIES,
  SearchCategory,
} from './searchCategories'
import { searchResultsFor } from './searchQuery'
import { SearchResults } from './SearchResultsObjClass'
import translations from './SearchResultsComponent.translations.json'

const DEFAULT_CATEGORY = ALL_CATEGORY

export const SearchResultsComponent = connect(({ page }: { page: Obj }) => {
  const t = useTranslate()
  const params = currentPageParams()
  const query = ensureString(params.q).trim()
  const category =
    SEARCH_CATEGORIES.find(
      ({ title }) => title === ensureString(params.category),
    ) ?? DEFAULT_CATEGORY

  const [searchResults, setSearchResults] = useState<{
    results: Obj[]
    count: number
  } | null>(null)

  useEffect(() => {
    if (!query) {
      setSearchResults({ results: [], count: 0 })
      return
    }

    load(() => searchResultsFor(query, category.objClasses)).then(
      setSearchResults,
    )
  }, [query, category])

  return (
    <main id="main">
      <article>
        <ContentTag tag="div" content={page} attribute="body" />
        <div className="container search-results">
          <SearchResultsSearchField
            page={page}
            query={query}
            category={category}
          />
          <SearchResultsCategoryTabs
            page={page}
            query={query}
            activeCategory={category}
          />
          {!!query && (
            <p className="search-results__query">
              {t('SearchResult.resultsFor', translations, {
                count: searchResults?.count ?? 0,
              })}{' '}
              „{query}“
            </p>
          )}
          {searchResults && (
            <SearchResultsList
              results={searchResults.results}
              category={category}
            />
          )}
        </div>
      </article>
    </main>
  )
})
provideComponent(SearchResults, SearchResultsComponent)

const SearchResultsSearchField = connect(function SearchResultsSearchField({
  page,
  query,
  category,
}: {
  page: Obj
  query: string
  category: SearchCategory
}) {
  const t = useTranslate()
  const [value, setValue] = useState(query)

  useEffect(() => setValue(query), [query])

  const placeholder = t('SearchResult.placeholder', translations)

  return (
    <form
      role="search"
      className="search-results__form"
      onSubmit={(event) => {
        event.preventDefault()
        navigateTo(page, { params: paramsFor(value, category.title) })
      }}
    >
      <input
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="search-results__input"
        autoComplete="off"
      />
      <button type="submit" className="search-results__submit">
        {t('SearchResult.submitLabel', translations)}
      </button>
    </form>
  )
})

const SearchResultsCategoryTabs = connect(function SearchResultsCategoryTabs({
  page,
  query,
  activeCategory,
}: {
  page: Obj
  query: string
  activeCategory: SearchCategory
}) {
  const t = useTranslate()

  return (
    <nav
      className="search-results__categories"
      aria-label={t('SearchResult.categoriesLabel', translations)}
    >
      {SEARCH_CATEGORIES.map((searchCategory) => (
        <a
          key={searchCategory.title}
          href={`?${toSearchParamsString(query, searchCategory.title)}`}
          className={`search-results__category${
            searchCategory.title === activeCategory.title
              ? ' search-results__category--active'
              : ''
          }`}
          aria-current={
            searchCategory.title === activeCategory.title ? 'true' : undefined
          }
          onClick={(event) => {
            if (isModifiedClick(event)) return
            event.preventDefault()
            navigateTo(page, { params: paramsFor(query, searchCategory.title) })
          }}
        >
          {searchCategory.title}
        </a>
      ))}
    </nav>
  )
})

function isModifiedClick(event: MouseEvent): boolean {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
}

function SearchResultsList({
  results,
  category,
}: {
  results: Obj[]
  category: SearchCategory
}) {
  const t = useTranslate()

  if (results.length === 0) {
    return (
      <p className="search-results__empty">
        {t('SearchResult.noResults', translations)}
      </p>
    )
  }

  if (category.title === IMAGES_AND_VIDEOS.title) {
    return <SearchResultsImageGrid results={results} />
  }

  return (
    <ul className="search-results__list">
      {results.map((result) => (
        <SearchResultsListItem key={result.id()} result={result} />
      ))}
    </ul>
  )
}

// `navigateTo`'s `params` merge into the current page's query parameters, so
// a param has to be explicitly set to `null` to remove it (e.g. switching
// back to the default category must drop `category`, not just omit it).
function paramsFor(query: string, categoryTitle: string) {
  return {
    q: query || null,
    category: categoryTitle === DEFAULT_CATEGORY.title ? null : categoryTitle,
  }
}

function toSearchParamsString(query: string, categoryTitle: string): string {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  if (categoryTitle !== DEFAULT_CATEGORY.title) {
    params.set('category', categoryTitle)
  }
  return params.toString()
}
