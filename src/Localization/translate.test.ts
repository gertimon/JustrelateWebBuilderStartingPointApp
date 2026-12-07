import { translate } from 'src/Localization/translate'

describe('translate', () => {
  it('returns the catalog value for a known key/language', () => {
    expect(translate('App.skipToContent', 'de')).toBe('Zum Inhalt springen')
  })

  it('resolves nested multi-segment keys', () => {
    expect(translate('NavigationSearch.openSearch', 'fr')).toBe(
      'Ouvrir la recherche',
    )
  })

  it('falls back to English when the requested language lacks the key', () => {
    expect(
      translate('App.skipToContent', 'de', {
        en: { App: { skipToContent: 'English extra' } },
      }),
    ).toBe('Zum Inhalt springen')
  })

  it('prefers extra[language] over the global catalog', () => {
    expect(
      translate('App.skipToContent', 'de', {
        de: { App: { skipToContent: 'Überschrieben' } },
      }),
    ).toBe('Überschrieben')
  })

  it('prefers extra.en over the global en catalog, but loses to extra[language]', () => {
    expect(
      translate('App.skipToContent', 'en', {
        en: { App: { skipToContent: 'Overridden English' } },
      }),
    ).toBe('Overridden English')
  })

  it('prefers the global catalog for the requested language over extra.en', () => {
    expect(
      translate('App.skipToContent', 'de', {
        en: { App: { skipToContent: 'Overridden English' } },
      }),
    ).toBe('Zum Inhalt springen')
  })

  it('returns the raw key and warns when the key exists nowhere', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

    expect(translate('Nonexistent.key', 'en')).toBe('Nonexistent.key')
    expect(warn).toHaveBeenCalledWith(
      'Missing translation for key "Nonexistent.key" (language: "en")',
    )
  })

  it('interpolates {{placeholder}}s from params', () => {
    expect(
      translate('App.skipToContent', 'de', undefined, {
        count: 12,
      }),
    ).toBe('Zum Inhalt springen')

    expect(
      translate('Results.count', 'en', {
        en: { Results: { count: 'There are {{count}} results' } },
      }),
    ).toBe('There are {{count}} results')

    expect(
      translate(
        'Results.count',
        'en',
        { en: { Results: { count: 'There are {{count}} results' } } },
        { count: 12 },
      ),
    ).toBe('There are 12 results')
  })

  it('interpolates multiple distinct placeholders', () => {
    expect(
      translate(
        'Greeting.hello',
        'en',
        { en: { Greeting: { hello: '{{greeting}}, {{name}}!' } } },
        { greeting: 'Hello', name: 'Ada' },
      ),
    ).toBe('Hello, Ada!')
  })

  it('leaves an unmatched placeholder in place and warns', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

    expect(
      translate(
        'Results.count',
        'en',
        { en: { Results: { count: 'There are {{count}} results' } } },
        {},
      ),
    ).toBe('There are {{count}} results')
    expect(warn).toHaveBeenCalledWith(
      'Missing interpolation param "count" for "There are {{count}} results"',
    )
  })
})
