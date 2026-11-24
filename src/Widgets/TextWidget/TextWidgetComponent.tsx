import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { TextWidget } from './TextWidgetClass'

provideComponent(TextWidget, ({ widget }) => {
  const alignment = widget.get('alignment')

  return (
    <WidgetTag className="widget text-widget">
      <ContentTag
        attribute="text"
        className={alignment ? `text-widget--align-${alignment}` : undefined}
        content={widget}
        tag="div"
      />
    </WidgetTag>
  )
})
