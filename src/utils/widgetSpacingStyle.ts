import { CSSProperties } from 'react'
import { Widget } from 'scrivito'
import { defaultWidgetFallbacks } from 'src/Widgets/defaultWidgetEditingConfig'

export function widgetSpacingStyle(widget: Widget): CSSProperties {
  const style: CSSProperties = {}

  const marginTop = widget.get('marginTop') || defaultWidgetFallbacks.marginTop
  if (typeof marginTop === 'string' && marginTop) style.marginTop = marginTop

  const marginBottom =
    widget.get('marginBottom') || defaultWidgetFallbacks.marginBottom
  if (typeof marginBottom === 'string' && marginBottom) {
    style.marginBottom = marginBottom
  }

  const paddingTop =
    widget.get('paddingTop') || defaultWidgetFallbacks.paddingTop
  if (typeof paddingTop === 'string' && paddingTop) {
    style.paddingTop = paddingTop
  }

  const paddingBottom =
    widget.get('paddingBottom') || defaultWidgetFallbacks.paddingBottom
  if (typeof paddingBottom === 'string' && paddingBottom) {
    style.paddingBottom = paddingBottom
  }

  const paddingLeft =
    widget.get('paddingLeft') || defaultWidgetFallbacks.paddingLeft
  if (typeof paddingLeft === 'string' && paddingLeft) {
    style.paddingLeft = paddingLeft
  }

  const paddingRight =
    widget.get('paddingRight') || defaultWidgetFallbacks.paddingRight
  if (typeof paddingRight === 'string' && paddingRight) {
    style.paddingRight = paddingRight
  }

  return style
}
