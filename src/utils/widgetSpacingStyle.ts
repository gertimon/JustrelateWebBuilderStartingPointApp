import { CSSProperties } from 'react'
import { Widget } from 'scrivito'
import { defaultWidgetFallbacks } from 'src/Widgets/defaultWidgetEditingConfig'

export function widgetSpacingStyle(
  widget: Widget,
  specificFallbacks: Partial<typeof defaultWidgetFallbacks> = {},
): CSSProperties {
  const style: CSSProperties = {}
  const fallbacks = { ...defaultWidgetFallbacks, ...specificFallbacks }

  const marginTop = widget.get('marginTop') || fallbacks.marginTop
  if (typeof marginTop === 'string' && marginTop) style.marginTop = marginTop

  const marginBottom = widget.get('marginBottom') || fallbacks.marginBottom
  if (typeof marginBottom === 'string' && marginBottom) {
    style.marginBottom = marginBottom
  }

  const paddingTop = widget.get('paddingTop') || fallbacks.paddingTop
  if (typeof paddingTop === 'string' && paddingTop) {
    style.paddingTop = paddingTop
  }

  const paddingBottom = widget.get('paddingBottom') || fallbacks.paddingBottom
  if (typeof paddingBottom === 'string' && paddingBottom) {
    style.paddingBottom = paddingBottom
  }

  const paddingLeft = widget.get('paddingLeft') || fallbacks.paddingLeft
  if (typeof paddingLeft === 'string' && paddingLeft) {
    style.paddingLeft = paddingLeft
  }

  const paddingRight = widget.get('paddingRight') || fallbacks.paddingRight
  if (typeof paddingRight === 'string' && paddingRight) {
    style.paddingRight = paddingRight
  }

  return style
}
