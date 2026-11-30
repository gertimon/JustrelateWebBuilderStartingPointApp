// matches a@b.c: some non-space/non-@ chars, an @, more of the same, a dot, more of the same
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// allows digits, spaces, parens and hyphens, with an optional leading +, e.g. +49 (7131) 504-0
const PHONE_CHARS_PATTERN = /^\+?[0-9\s()-]+$/
const MIN_PHONE_DIGITS = 6

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value)
}

export function isValidPhoneNumber(value: string): boolean {
  if (!PHONE_CHARS_PATTERN.test(value)) return false
  const digitCount = (value.match(/[0-9]/g) ?? []).length
  return digitCount >= MIN_PHONE_DIGITS
}
