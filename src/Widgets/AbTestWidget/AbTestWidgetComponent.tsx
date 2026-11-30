import { useState } from 'react'
import {
  provideComponent,
  ContentTag,
  WidgetTag,
  Widget,
  isInPlaceEditingActive,
  currentEditor,
  connect,
} from 'scrivito'
import { AbTestGroupInstance } from 'src/Objs/AbTestGroup/AbTestGroupObjClass'
import { AbTestVariantWidgetInstance } from 'src/Widgets/AbTestVariantWidget/AbTestVariantWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { AbTestWidget } from './AbTestWidgetClass'
import { assignAbTestVariant, pickAbTestVariant } from './pickAbTestVariant'

function pickOtherVariant(
  variants: AbTestVariantWidgetInstance[],
  current: AbTestVariantWidgetInstance,
): AbTestVariantWidgetInstance {
  const others = variants.filter((variant) => variant !== current)
  if (others.length === 0) return current
  return others[Math.floor(Math.random() * others.length)]!
}

export const AbTestWidgetComponent = ({ widget }: { widget: Widget }) => {
  const variants = widget.get('content') as AbTestVariantWidgetInstance[]
  const [, forceRerender] = useState(0)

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

  const group = widget.get('testGroup') as AbTestGroupInstance | undefined
  const testId = group
    ? group.id()
    : (widget.get('testName') as string) || widget.id()

  const winner = pickAbTestVariant(testId, variants)
  if (!winner) return null

  return (
    <WidgetTag
      className="widget ab-test-widget"
      style={widgetSpacingStyle(widget)}
    >
      {currentEditor() && (
        <div className="ab-test-widget__editor-info">
          {(group?.get('title') as string) || 'Test'}: you are currently in
          variant &quot;
          {(winner.get('variantName') as string) || 'Unnamed variant'}&quot;
          {variants.length > 1 && (
            <button
              type="button"
              onClick={() => {
                assignAbTestVariant(
                  testId,
                  pickOtherVariant(variants, winner),
                )
                forceRerender((count) => count + 1)
              }}
            >
              Switch variant
            </button>
          )}
        </div>
      )}
      <ContentTag content={winner} attribute="content" />
    </WidgetTag>
  )
}
provideComponent(AbTestWidget, connect(AbTestWidgetComponent))
