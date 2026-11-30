import { AbTestVariantWidgetInstance } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'

function variantKey(variant: AbTestVariantWidgetInstance): string {
  return (variant.get('variantName') as string) || variant.id()
}

export function pickAbTestVariant(
  testId: string,
  variants: AbTestVariantWidgetInstance[],
): AbTestVariantWidgetInstance | undefined {
  if (variants.length === 0) return undefined

  const key = `abtest:${testId}`
  const storedKey = localStorage.getItem(key)
  const stored = variants.find((variant) => variantKey(variant) === storedKey)
  if (stored) return stored

  const picked = variants[Math.floor(Math.random() * variants.length)]!
  localStorage.setItem(key, variantKey(picked))
  return picked
}

export function assignAbTestVariant(
  testId: string,
  variant: AbTestVariantWidgetInstance,
): void {
  localStorage.setItem(`abtest:${testId}`, variantKey(variant))
}
