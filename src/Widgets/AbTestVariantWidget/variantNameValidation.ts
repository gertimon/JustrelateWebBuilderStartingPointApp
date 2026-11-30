import { AbTestGroupInstance } from 'src/Objs/AbTestGroup/AbTestGroupObjClass'

export function variantNameValidation(
  variantName: string,
  testGroup: AbTestGroupInstance | undefined,
) {
  const variantNames = (testGroup?.get('variantNames') ?? []) as string[]
  if (!testGroup || !variantName || variantNames.length === 0) return null

  if (!variantNames.includes(variantName)) {
    return {
      message: `"${variantName}" is not one of the test group's variant names (${variantNames.join(', ')}).`,
      severity: 'warning' as const,
    }
  }

  return null
}
