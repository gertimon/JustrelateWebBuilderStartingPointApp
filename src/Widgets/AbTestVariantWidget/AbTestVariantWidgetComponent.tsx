import {
  provideComponent,
  ContentTag,
  WidgetTag,
  Widget,
  currentEditor,
} from 'scrivito'
import { AbTestVariantWidget } from './AbTestVariantWidgetClass'

export const AbTestVariantWidgetComponent = ({
  widget,
}: {
  widget: Widget
}) => (
  <WidgetTag className="widget ab-test-variant-widget">
    {currentEditor() && (
      <div className="ab-test-variant-widget__label">
        {(widget.get('variantName') as string) || 'Unnamed variant'}
      </div>
    )}
    <ContentTag content={widget} attribute="content" />
  </WidgetTag>
)
provideComponent(AbTestVariantWidget, AbTestVariantWidgetComponent)
