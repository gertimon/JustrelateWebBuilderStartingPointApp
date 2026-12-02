import {
  getWithExpiry,
  setWithExpiry,
  pruneExpired,
} from 'src/utils/localStorageWithExpiry'
import { AbTestVariantWidgetInstance } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'

const VARIANT_TTL_MS = 1000 * 60 * 60 * 24 * 90 // 3 months
const KEY_PREFIX = 'abtest:'

function variantKey(variant: AbTestVariantWidgetInstance): string {
  return (variant.get('variantName') as string) || variant.id()
}

// getWithExpiry only cleans up the one key it's asked for, so a test that's
// since been deleted from the page would otherwise sit in localStorage
// forever. Call this once per widget mount to also sweep out orphaned keys.
export function pruneExpiredAbTestEntries(): void {
  pruneExpired(KEY_PREFIX)
}

// Fired on the same `window` that made the change — unlike the native
// `storage` event, which only fires in *other* tabs/windows — so every
// AbTestWidgetComponent for the same test can re-render immediately.
export const AB_TEST_VARIANT_CHANGE_EVENT = 'abtest:variant-change'

export type AbTestVariantChangeDetail = { testId: string }

export function pickAbTestVariant(
  testId: string,
  variants: AbTestVariantWidgetInstance[],
): AbTestVariantWidgetInstance | undefined {
  if (variants.length === 0) return undefined

  const key = `${KEY_PREFIX}${testId}`
  const storedKey = getWithExpiry(key)
  const stored = variants.find((variant) => variantKey(variant) === storedKey)
  if (stored) return stored

  const picked = variants[Math.floor(Math.random() * variants.length)]!
  setWithExpiry(key, variantKey(picked), VARIANT_TTL_MS)
  return picked
}

export function assignAbTestVariant(
  testId: string,
  variant: AbTestVariantWidgetInstance,
): void {
  setWithExpiry(`${KEY_PREFIX}${testId}`, variantKey(variant), VARIANT_TTL_MS)
  window.dispatchEvent(
    new CustomEvent<AbTestVariantChangeDetail>(AB_TEST_VARIANT_CHANGE_EVENT, {
      detail: { testId },
    }),
  )
}
