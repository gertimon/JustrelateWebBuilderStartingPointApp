import { provideComponent, ContentTag, WidgetTag, Widget } from 'scrivito'
import { TableWidget } from './TableWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'

export const TableWidgetComponent = ({ widget }: { widget: Widget }) => (
  <WidgetTag className="widget table-widget" style={widgetSpacingStyle(widget)}>
    <ContentTag
      attribute="content"
      className="table-widget__scroll"
      content={widget}
      tag="div"
    />
  </WidgetTag>
)

provideComponent(TableWidget, TableWidgetComponent)
