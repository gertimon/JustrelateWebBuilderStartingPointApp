import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { SectionWidget } from './SectionWidgetClass'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'

provideComponent(SectionWidget, ({ widget }) => {
  const backgroundColor = widget.get('backgroundColor') || 'transparent'

  return (
    <WidgetTag
      tag="section"
      className={`widget section-widget bg-${backgroundColor}`}
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag
        tag="div"
        content={widget}
        className="container section-widget__content"
        attribute="content"
      />
    </WidgetTag>
  )
})
