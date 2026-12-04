import { FormEvent, useEffect, useRef, useState } from 'react'
import { connect, currentLanguage, load, navigateTo } from 'scrivito'
import { CloseIcon, SearchIcon } from 'src/Components/Elements/Icons'
import { ALL_CATEGORY } from 'src/Objs/SearchResults/searchCategories'
import {
  findSearchResultsPage,
  suggestFor,
} from 'src/Objs/SearchResults/searchQuery'

const SUGGEST_DEBOUNCE_MS = 200
const MIN_QUERY_LENGTH = 2

// The Navigation quick search isn't scoped to a category, so it searches
// across every class configured in the "All" category.
const ALL_OBJ_CLASSES = ALL_CATEGORY.objClasses

export const NavigationSearch = connect(function NavigationSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    const trimmedQuery = query.trim()
    if (trimmedQuery.length < MIN_QUERY_LENGTH) {
      setSuggestions([])
      return
    }

    const timeoutId = window.setTimeout(() => {
      load(() => suggestFor(trimmedQuery, ALL_OBJ_CLASSES)).then(setSuggestions)
    }, SUGGEST_DEBOUNCE_MS)

    return () => window.clearTimeout(timeoutId)
  }, [query])

  function search(searchTerm: string) {
    const term = searchTerm.trim()
    if (!term) return

    navigateTo(findSearchResultsPage, { params: { q: term } })
    close()
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    search(query)
  }

  function close() {
    setIsOpen(false)
    setQuery('')
    setSuggestions([])
  }

  return (
    <div className="navigation-search">
      <button
        type="button"
        className="navigation-search__toggle"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-label={localizeToggleLabel(isOpen)}
        title={localizeToggleLabel(isOpen)}
      >
        {isOpen ? <CloseIcon /> : <SearchIcon />}
      </button>

      {isOpen && (
        <form
          role="search"
          className="navigation-search__form"
          onSubmit={handleSubmit}
        >
          <div className="navigation-search__row">
            <input
              ref={inputRef}
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={localizePlaceholder()}
              aria-label={localizePlaceholder()}
              className="navigation-search__input"
              autoComplete="off"
            />
            <button
              type="submit"
              className="navigation-search__submit"
              aria-label={localizeSubmitLabel()}
              title={localizeSubmitLabel()}
            >
              <SearchIcon />
            </button>
          </div>

          {suggestions.length > 0 && (
            <ul className="navigation-search__suggestions">
              {suggestions.map((suggestion) => (
                <li key={suggestion}>
                  <button
                    type="button"
                    className="navigation-search__suggestion"
                    onClick={() => search(suggestion)}
                  >
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>
      )}
    </div>
  )
})

function localizeToggleLabel(isOpen: boolean): string {
  switch (currentLanguage()) {
    case 'de':
      return isOpen ? 'Suche schließen' : 'Suche öffnen'
    case 'fr':
      return isOpen ? 'Fermer la recherche' : 'Ouvrir la recherche'
    case 'pl':
      return isOpen ? 'Zamknij wyszukiwanie' : 'Otwórz wyszukiwanie'
    default:
      return isOpen ? 'Close search' : 'Open search'
  }
}

function localizePlaceholder(): string {
  switch (currentLanguage()) {
    case 'de':
      return 'Suchen …'
    case 'fr':
      return 'Rechercher …'
    case 'pl':
      return 'Szukaj …'
    default:
      return 'Search …'
  }
}

function localizeSubmitLabel(): string {
  switch (currentLanguage()) {
    case 'de':
      return 'Suchen'
    case 'fr':
      return 'Rechercher'
    case 'pl':
      return 'Szukaj'
    default:
      return 'Search'
  }
}
