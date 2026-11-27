import { provideComponent, LinkTag, WidgetTag, connect } from 'scrivito'
import { CallToActionWidget } from './CallToActionWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

provideComponent(
  CallToActionWidget,
  connect(({ widget }) => {
    const destination = widget.get('destination')
    if (!destination) return null

    const color = widget.get('color') || 'primary'
    const size = widget.get('size') || 'medium'
    const alignment = widget.get('alignment') || 'left'
    const label = destination.title() || destination.url() || ''

    const ctaClassNames = ['cta', `bg-${color}`, `--${size}`]
    if (widget.get('fullWidth')) ctaClassNames.push('cta--full-width')

    return (
      <WidgetTag
        className={`widget call-to-action-widget align-${alignment as string}`}
        style={widgetSpacingStyle(widget)}
      >
        <LinkTag to={destination} className={ctaClassNames.join(' ')}>
          {label}
        </LinkTag>
      </WidgetTag>
    )
  }),
)
