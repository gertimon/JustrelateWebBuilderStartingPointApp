import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { SectionWidget } from './SectionWidgetClass'
import { sectionWidgetSpacingFallbacks } from './SectionWidgetEditingConfig'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

provideComponent(SectionWidget, ({ widget }) => {
  const backgroundColor = widget.get('backgroundColor') || 'transparent'

  return (
    <WidgetTag
      tag="section"
      className={`widget section-widget bg-${backgroundColor}`}
      style={widgetSpacingStyle(widget, sectionWidgetSpacingFallbacks)}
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
