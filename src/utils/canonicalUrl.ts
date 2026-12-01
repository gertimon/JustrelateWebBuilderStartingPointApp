import { ensureString } from 'src/utils/ensureString'

export function canonicalUrl(): string {
  return ensureString(import.meta.env.CANONICAL_URL).replace(/\/+$/, '')
}
