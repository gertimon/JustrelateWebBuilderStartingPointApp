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

// strips HTML tags so rich-text/HTML attributes are measured by their visible text length, not markup
const HTML_TAG_PATTERN = /<\/?[^>]+(>|$)/g

export function isTextToLong(
  value: string,
  maxLength: number,
  warnLength?: number,
  isHtml?: boolean,
): { message: string; severity: 'warning' | 'error' | 'info' } {
  const length = (isHtml ? value.replace(HTML_TAG_PATTERN, '') : value).length

  if (length > maxLength) {
    return {
      message: `Text is too long. Please keep it under ${maxLength} characters. (Current length: ${length})`,
      severity: 'error',
    }
  }
  if (length > (warnLength || maxLength)) {
    return {
      message: `Your text is ${length}/${maxLength} characters long. It is maybe to long.`,
      severity: 'warning',
    }
  }
  return {
    message: `Your text is ${length}/${maxLength} characters long.`,
    severity: 'info',
  }
}
