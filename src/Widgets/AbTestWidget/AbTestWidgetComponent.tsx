import {
  provideComponent,
  ContentTag,
  WidgetTag,
  Widget,
  isInPlaceEditingActive,
} from 'scrivito'
import { AbTestVariantWidgetInstance } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { AbTestWidget } from './AbTestWidgetClass'
import { pickAbTestVariant } from './pickAbTestVariant'

export const AbTestWidgetComponent = ({ widget }: { widget: Widget }) => {
  const variants = widget.get('content') as AbTestVariantWidgetInstance[]

  if (isInPlaceEditingActive() || variants.length === 0) {
    return (
      <WidgetTag
        className="widget ab-test-widget"
        style={widgetSpacingStyle(widget)}
      >
        <ContentTag content={widget} attribute="content" />
      </WidgetTag>
    )
  }

  const winner = pickAbTestVariant(
    (widget.get('testName') as string) || widget.id(),
    variants,
  )
  if (!winner) return null

  return (
    <WidgetTag
      className="widget ab-test-widget"
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag content={winner} attribute="content" />
    </WidgetTag>
  )
}
provideComponent(AbTestWidget, AbTestWidgetComponent)
