import { CSSProperties } from 'react'
import { Widget } from 'scrivito'

export function widgetSpacingStyle(widget: Widget): CSSProperties {
  const style: CSSProperties = {}

  const marginTop = widget.get('marginTop')
  if (typeof marginTop === 'string' && marginTop) style.marginTop = marginTop

  const marginBottom = widget.get('marginBottom')
  if (typeof marginBottom === 'string' && marginBottom) {
    style.marginBottom = marginBottom
  }

  const paddingTop = widget.get('paddingTop')
  if (typeof paddingTop === 'string' && paddingTop) {
    style.paddingTop = paddingTop
  }

  const paddingBottom = widget.get('paddingBottom')
  if (typeof paddingBottom === 'string' && paddingBottom) {
    style.paddingBottom = paddingBottom
  }

  const paddingLeft = widget.get('paddingLeft')
  if (typeof paddingLeft === 'string' && paddingLeft) {
    style.paddingLeft = paddingLeft
  }

  const paddingRight = widget.get('paddingRight')
  if (typeof paddingRight === 'string' && paddingRight) {
    style.paddingRight = paddingRight
  }

  return style
}
