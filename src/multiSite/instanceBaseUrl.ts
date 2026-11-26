import { ensureString } from 'src/utils/ensureString'

const origin =
  typeof window !== 'undefined'
    ? window.location.origin
    : ensureString(import.meta.env.SCRIVITO_ORIGIN)

export function instanceBaseUrl(): string {
  if (!origin) throw new Error('No origin defined!')

  return origin
}
