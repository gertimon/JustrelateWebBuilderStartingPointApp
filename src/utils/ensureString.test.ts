import { ensureString } from './ensureString'

describe('ensureString', () => {
  it('returns the value when it is a string', () => {
    expect(ensureString('hello')).toBe('hello')
  })

  it('returns an empty string for non-string values', () => {
    expect(ensureString(42)).toBe('')
    expect(ensureString(null)).toBe('')
    expect(ensureString(undefined)).toBe('')
  })
})
