import { provideComponent, ContentTag, WidgetTag, Widget } from 'scrivito'
import { HeadlineWidget } from './HeadlineWidgetClass'
import { slugify } from '@justrelate/slugify'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

export const HeadlineWidgetComponent = ({ widget }: { widget: Widget }) => {
  const style = widget.get('style') || 'h2'
  const alignment = widget.get('alignment')
  const anchor = widget.get('anchor')

  const classNames = [`heading-${style as string}`]
  if (alignment) classNames.push(`align-${alignment as string}`)
  if (widget.get('uppercase')) classNames.push('uppercase')
  if (anchor) classNames.push('--has-anchor')

  return (
    <WidgetTag
      className="widget headline-widget"
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag
        content={widget}
        attribute="headline"
        className={classNames.join(' ')}
        tag={headlineTag(widget.get('level') as string, style as string)}
        id={slugify(widget.get('anchor') as string)}
      />
    </WidgetTag>
  )
}

export function headlineTag(level: string | null, style: string): string {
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

provideComponent(HeadlineWidget, HeadlineWidgetComponent)
