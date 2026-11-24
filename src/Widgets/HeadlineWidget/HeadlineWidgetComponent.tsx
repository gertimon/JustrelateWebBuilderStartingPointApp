import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { HeadlineWidget } from './HeadlineWidgetClass'
import { slugify } from '@justrelate/slugify'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'

provideComponent(HeadlineWidget, ({ widget }) => {
  const style = widget.get('style') || 'h2'
  const alignment = widget.get('alignment')

  const classNames = [`headline-widget--style-${style}`]
  if (alignment) classNames.push(`align-${alignment}`)
  if (widget.get('uppercase')) classNames.push('uppercase')

  return (
    <WidgetTag
      className="widget headline-widget"
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag
        content={widget}
        attribute="headline"
        className={classNames.join(' ')}
        tag={tag(widget.get('level'), style)}
        id={slugify(widget.get('headline'))}
      />
    </WidgetTag>
  )
})

function tag(level: string | null, style: string): string {
  if (level) return level

  if (style === 'display-1') return 'h1'
  if (style === 'display-2') return 'h2'
  if (style === 'display-3') return 'h3'
  if (style === 'display-4') return 'h4'
  if (style === 'display-5') return 'h5'
  if (style === 'display-6') return 'h6'
  if (style === 'label-headline') return 'div'
  if (style === 'label-subtitle') return 'div'

  return style
}
