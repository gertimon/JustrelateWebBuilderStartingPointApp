import { isValidEmail, isValidPhoneNumber } from './validations'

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
