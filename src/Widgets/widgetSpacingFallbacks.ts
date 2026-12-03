export const defaultWidgetFallbacks = {
  marginTop: '',
  marginBottom: '1rem',
  paddingTop: '',
  paddingBottom: '',
  paddingLeft: '',
  paddingRight: '',
}

type SpecificWidgetFallbacks = Partial<typeof defaultWidgetFallbacks>

const specificFallbacksByObjClass: Record<string, SpecificWidgetFallbacks> = {}

export function registerWidgetSpacingFallbacks(
  objClass: string,
  specificFallbacks: SpecificWidgetFallbacks,
) {
  specificFallbacksByObjClass[objClass] = specificFallbacks
}

export function widgetSpacingFallbacksFor(objClass: string) {
  return { ...defaultWidgetFallbacks, ...specificFallbacksByObjClass[objClass] }
}
