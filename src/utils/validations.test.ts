import { isTextToLong, isValidEmail, isValidPhoneNumber } from './validations'

describe('isValidEmail', () => {
  it('accepts well-formed addresses', () => {
    expect(isValidEmail('jane.doe@example.com')).toBe(true)
    expect(isValidEmail('jane+doe@sub.example.co')).toBe(true)
  })

  it('rejects malformed addresses', () => {
    expect(isValidEmail('jane.doe@example')).toBe(false)
    expect(isValidEmail('jane.doe@')).toBe(false)
    expect(isValidEmail('@example.com')).toBe(false)
    expect(isValidEmail('jane doe@example.com')).toBe(false)
    expect(isValidEmail('not an email')).toBe(false)
    expect(isValidEmail('')).toBe(false)
  })
})

describe('isValidPhoneNumber', () => {
  it('accepts common phone number formats', () => {
    expect(isValidPhoneNumber('+49 7131 504-0')).toBe(true)
    expect(isValidPhoneNumber('(07131) 504-0')).toBe(true)
    expect(isValidPhoneNumber('071315040')).toBe(true)
  })

  it('rejects values that are not phone numbers', () => {
    expect(isValidPhoneNumber('call me')).toBe(false)
    expect(isValidPhoneNumber('123')).toBe(false)
    expect(isValidPhoneNumber('')).toBe(false)
  })
})

describe('isTextToLong', () => {
  it('returns an info severity when under the warn length', () => {
    expect(isTextToLong('hello', 10, 8)).toEqual({
      message: 'Your text is 5/10 characters long.',
      severity: 'info',
    })
  })

  it('returns a warning severity when over the warn length but under the max length', () => {
    expect(isTextToLong('hello there', 20, 10)).toEqual({
      message: 'Your text is 11/20 characters long. It is maybe to long.',
      severity: 'warning',
    })
  })

  it('returns an error severity when over the max length', () => {
    expect(isTextToLong('hello there', 5)).toEqual({
      message:
        'Text is too long. Please keep it under 5 characters. (Current length: 11)',
      severity: 'error',
    })
  })

  it('falls back to the max length as the warn length when none is given', () => {
    expect(isTextToLong('hello', 5).severity).toBe('info')
    expect(isTextToLong('hello!', 5).severity).toBe('error')
  })

  it('counts HTML tags as part of the length when isHtml is not set', () => {
    const result = isTextToLong('<p>hi</p>', 5)
    expect(result).toEqual({
      message:
        'Text is too long. Please keep it under 5 characters. (Current length: 9)',
      severity: 'error',
    })
  })

  it('strips HTML tags before measuring the length when isHtml is true', () => {
    const result = isTextToLong('<p>hi</p>', 5, undefined, true)
    expect(result).toEqual({
      message: 'Your text is 2/5 characters long.',
      severity: 'info',
    })
  })
})
