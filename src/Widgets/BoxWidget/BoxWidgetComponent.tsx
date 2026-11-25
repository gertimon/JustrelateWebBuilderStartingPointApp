import { provideComponent, ContentTag, WidgetTag } from 'scrivito'
import { BoxWidget } from './BoxWidgetClass'
import { widgetSpacingStyle } from '../../utils/widgetSpacingStyle'
import './BoxWidget.scss'

provideComponent(BoxWidget, ({ widget }) => {
  const backgroundColor = widget.get('backgroundColor') || 'white'

  return (
    <WidgetTag
      className={`widget box-widget bg-${backgroundColor}`}
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag content={widget} attribute="content" renderEmptyAttribute />
    </WidgetTag>
  )
})
