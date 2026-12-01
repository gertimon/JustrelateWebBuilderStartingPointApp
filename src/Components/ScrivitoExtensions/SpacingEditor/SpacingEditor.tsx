import { canEdit, connect, isComparisonActive, uiContext, Widget } from 'scrivito'
import './SpacingEditor.scss'
import { ensureString } from 'src/utils/ensureString'

type SpacingAttribute =
  | 'marginTop'
  | 'marginBottom'
  | 'paddingTop'
  | 'paddingBottom'
  | 'paddingLeft'
  | 'paddingRight'

// Keep in sync with `defaultWidgetFallbacks` in defaultWidgetEditingConfig.tsx
// (not imported from there to avoid a circular import, since that file renders this component).
const placeholderFor: Record<SpacingAttribute, string> = {
  marginTop: '0',
  marginBottom: '1rem',
  paddingTop: '0',
  paddingBottom: '0',
  paddingLeft: '0',
  paddingRight: '0',
}

export const SpacingEditor = connect(function SpacingEditor({
  widget,
}: {
  widget: Widget
}) {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  const readOnly = !canEdit(widget.obj()) || isComparisonActive()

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
        placeholder={placeholderFor.marginTop}
        readOnly={readOnly}
        onChange={(value) => update('marginTop', value)}
      />
      <SpacingInput
        position="bottom"
        value={marginBottom}
        placeholder={placeholderFor.marginBottom}
        readOnly={readOnly}
        onChange={(value) => update('marginBottom', value)}
      />
      <div className="spacing-editor-padding">
        <span className="spacing-editor-label">padding</span>
        <SpacingInput
          position="top"
          value={paddingTop}
          placeholder={placeholderFor.paddingTop}
          readOnly={readOnly}
          onChange={(value) => update('paddingTop', value)}
        />
        <SpacingInput
          position="bottom"
          value={paddingBottom}
          placeholder={placeholderFor.paddingBottom}
          readOnly={readOnly}
          onChange={(value) => update('paddingBottom', value)}
        />
        <SpacingInput
          position="left"
          value={paddingLeft}
          placeholder={placeholderFor.paddingLeft}
          readOnly={readOnly}
          onChange={(value) => update('paddingLeft', value)}
        />
        <SpacingInput
          position="right"
          value={paddingRight}
          placeholder={placeholderFor.paddingRight}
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
