type StoredValue = { value: string; expiresAt: number }

export function getWithExpiry(key: string): string | undefined {
  if (typeof localStorage === 'undefined') return undefined

  const raw = localStorage.getItem(key)
  if (!raw) return undefined

  let stored: StoredValue
  try {
    stored = JSON.parse(raw)
  } catch {
    localStorage.removeItem(key)
    return undefined
  }

  if (Date.now() > stored.expiresAt) {
    localStorage.removeItem(key)
    return undefined
  }

  return stored.value
}

export function setWithExpiry(key: string, value: string, ttlMs: number): void {
  if (typeof localStorage === 'undefined') return

  const stored: StoredValue = { value, expiresAt: Date.now() + ttlMs }
  localStorage.setItem(key, JSON.stringify(stored))
}

// Removes expired entries even for keys nobody reads anymore (e.g. a
// since-deleted test), since getWithExpiry only cleans up on access.
export function pruneExpired(keyPrefix: string): void {
  if (typeof localStorage === 'undefined') return

  for (let index = localStorage.length - 1; index >= 0; index--) {
    const key = localStorage.key(index)
    if (key?.startsWith(keyPrefix)) getWithExpiry(key)
  }
}
