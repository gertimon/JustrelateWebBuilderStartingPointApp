import {
  canEdit,
  connect,
  isComparisonActive,
  uiContext,
  Widget,
} from 'scrivito'
import './SpacingEditor.scss'
import { ensureString } from 'src/utils/ensureString'
import { widgetSpacingFallbacksFor } from 'src/Widgets/widgetSpacingFallbacks'

type SpacingAttribute =
  | 'marginTop'
  | 'marginBottom'
  | 'paddingTop'
  | 'paddingBottom'
  | 'paddingLeft'
  | 'paddingRight'

export const SpacingEditor = connect(function SpacingEditor({
  widget,
}: {
  widget: Widget
}) {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  const readOnly = !canEdit(widget.obj()) || isComparisonActive()

  // Resolved live from the widget's own class on every render, rather than threaded
  // in as a prop from the properties-panel config: Scrivito appears to cache the
  // rendered editor per properties-group key, which is shared across all widget
  // classes, so a prop baked into that config at module-load time can go stale when
  // switching between widgets of different classes.
  const placeholders = widgetSpacingFallbacksFor(widget.objClass())

  // Read every attribute unconditionally here (not inside a child component), so
  // "connect" tracks all of them and rerenders this component as soon as any of them changes.
  const marginTop = ensureString(widget.get('marginTop'))
  const marginBottom = ensureString(widget.get('marginBottom'))
  const paddingTop = ensureString(widget.get('paddingTop'))
  const paddingBottom = ensureString(widget.get('paddingBottom'))
  const paddingLeft = ensureString(widget.get('paddingLeft'))
  const paddingRight = ensureString(widget.get('paddingRight'))

  const update = (attribute: SpacingAttribute, value: string) => {
    if (readOnly) return
    widget.update({ [attribute]: value })
  }

  return (
    <div className={`scrivito_${theme} spacing-editor`}>
      <span className="spacing-editor-label">margin</span>
      <SpacingInput
        position="top"
        value={marginTop}
        placeholder={placeholders.marginTop}
        readOnly={readOnly}
        onChange={(value) => update('marginTop', value)}
      />
      <SpacingInput
        position="bottom"
        value={marginBottom}
        placeholder={placeholders.marginBottom}
        readOnly={readOnly}
        onChange={(value) => update('marginBottom', value)}
      />
      <div className="spacing-editor-padding">
        <span className="spacing-editor-label">padding</span>
        <SpacingInput
          position="top"
          value={paddingTop}
          placeholder={placeholders.paddingTop}
          readOnly={readOnly}
          onChange={(value) => update('paddingTop', value)}
        />
        <SpacingInput
          position="bottom"
          value={paddingBottom}
          placeholder={placeholders.paddingBottom}
          readOnly={readOnly}
          onChange={(value) => update('paddingBottom', value)}
        />
        <SpacingInput
          position="left"
          value={paddingLeft}
          placeholder={placeholders.paddingLeft}
          readOnly={readOnly}
          onChange={(value) => update('paddingLeft', value)}
        />
        <SpacingInput
          position="right"
          value={paddingRight}
          placeholder={placeholders.paddingRight}
          readOnly={readOnly}
          onChange={(value) => update('paddingRight', value)}
        />
        <div className="spacing-editor-content" />
      </div>
    </div>
  )
})

function SpacingInput({
  position,
  value,
  placeholder,
  readOnly,
  onChange,
}: {
  position: 'top' | 'bottom' | 'left' | 'right'
  value: string
  placeholder: string
  readOnly: boolean
  onChange: (value: string) => void
}) {
  return (
    <input
      type="text"
      className={`spacing-editor-input spacing-editor-input--${position}`}
      value={value}
      placeholder={placeholder}
      disabled={readOnly}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
