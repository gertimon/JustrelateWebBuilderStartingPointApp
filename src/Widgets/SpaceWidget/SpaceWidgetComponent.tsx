import { provideComponent, WidgetTag } from 'scrivito'
import { SpaceWidget } from './SpaceWidgetClass'

provideComponent(SpaceWidget, ({ widget }) => {
  const size = widget.get('size') || 5
  return (
    <WidgetTag
      className="widget space-widget"
      style={{ height: `${size}rem` }}
    />
  )
})
