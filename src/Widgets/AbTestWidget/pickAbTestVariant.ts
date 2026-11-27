import { AbTestVariantWidgetInstance } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'

export function pickAbTestVariant(
  testId: string,
  variants: AbTestVariantWidgetInstance[],
): AbTestVariantWidgetInstance | undefined {
  if (variants.length === 0) return undefined

  const key = `abtest:${testId}`
  const storedId = localStorage.getItem(key)
  const stored = variants.find((variant) => variant.id() === storedId)
  if (stored) return stored

  const picked = variants[Math.floor(Math.random() * variants.length)]!
  localStorage.setItem(key, picked.id())
  return picked
}
