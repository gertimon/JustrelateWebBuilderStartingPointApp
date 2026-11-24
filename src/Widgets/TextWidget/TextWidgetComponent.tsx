import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { TextWidget } from './TextWidgetClass'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'

provideComponent(TextWidget, ({ widget }) => {
  const alignment = widget.get('alignment')

  return (
    <WidgetTag
      className="widget text-widget"
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag
        attribute="text"
        className={alignment ? `text-wrapper align-${alignment}` : undefined}
        content={widget}
        tag="div"
      />
    </WidgetTag>
  )
})
