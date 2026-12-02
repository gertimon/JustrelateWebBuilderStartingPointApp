import { getWithExpiry, pruneExpired, setWithExpiry } from './localStorageWithExpiry'

describe('localStorageWithExpiry', () => {
  beforeEach(() => localStorage.clear())

  it('returns the stored value before it expires', () => {
    setWithExpiry('key', 'value', 1000)

    expect(getWithExpiry('key')).toBe('value')
  })

  it('returns undefined and removes the entry once it has expired', () => {
    vi.useFakeTimers()
    setWithExpiry('key', 'value', 1000)
    vi.advanceTimersByTime(1001)

    expect(getWithExpiry('key')).toBeUndefined()
    expect(localStorage.getItem('key')).toBeNull()

    vi.useRealTimers()
  })

  it('returns undefined for a key that was never set', () => {
    expect(getWithExpiry('missing')).toBeUndefined()
  })

  it('returns undefined and clears the entry when the stored value is not valid JSON', () => {
    localStorage.setItem('key', 'not-json')

    expect(getWithExpiry('key')).toBeUndefined()
    expect(localStorage.getItem('key')).toBeNull()
  })

  describe('pruneExpired', () => {
    it('removes expired entries matching the prefix, even if nobody reads that key anymore', () => {
      vi.useFakeTimers()
      setWithExpiry('prefix:stale', 'value', 1000)
      vi.advanceTimersByTime(1001)

      pruneExpired('prefix:')

      expect(localStorage.getItem('prefix:stale')).toBeNull()
      vi.useRealTimers()
    })

    it('leaves non-expired entries and entries outside the prefix untouched', () => {
      vi.useFakeTimers()
      setWithExpiry('prefix:fresh', 'value', 1000)
      setWithExpiry('other:stale', 'value', 1000)
      vi.advanceTimersByTime(1001)
      setWithExpiry('prefix:fresh', 'value', 1000)

      pruneExpired('prefix:')

      expect(getWithExpiry('prefix:fresh')).toBe('value')
      expect(localStorage.getItem('other:stale')).not.toBeNull()
      vi.useRealTimers()
    })
  })
})
