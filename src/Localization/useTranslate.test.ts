import { renderHook } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { useTranslate } from 'src/Localization/useTranslate'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useTranslate', () => {
  it('translates using the current Scrivito language', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('de')

    const { result } = renderHook(() => useTranslate())

    expect(result.current('App.skipToContent')).toBe('Zum Inhalt springen')
  })

  it('falls back to English for an unsupported language', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('xx')

    const { result } = renderHook(() => useTranslate())

    expect(result.current('App.skipToContent')).toBe('Skip to content')
  })

  it('falls back to English when currentLanguage() returns null', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue(null)

    const { result } = renderHook(() => useTranslate())

    expect(result.current('App.skipToContent')).toBe('Skip to content')
  })

  it('passes through an extra override tree', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('en')

    const { result } = renderHook(() => useTranslate())

    expect(
      result.current('Foo.bar', { en: { Foo: { bar: 'overridden' } } }),
    ).toBe('overridden')
  })

  it('interpolates params passed as the third argument', () => {
    vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('en')

    const { result } = renderHook(() => useTranslate())

    expect(
      result.current(
        'Foo.bar',
        { en: { Foo: { bar: 'There are {{count}} results' } } },
        { count: 3 },
      ),
    ).toBe('There are 3 results')
  })
})
