import { connect, uiContext } from 'scrivito'
import { ensureString } from 'src/utils/ensureString'
import './PresetInputEditor.scss'

type PresetInputEditorProps = {
  attributeValue: unknown
  presets: string[]
  placeholder?: string
  readOnly: boolean
  updateAttributeValue: (value: string) => void
}

export const PresetInputEditor = connect(function PresetInputEditor({
  attributeValue,
  presets,
  placeholder,
  readOnly,
  updateAttributeValue,
}: PresetInputEditorProps) {
  const theme = (uiContext() || { theme: null }).theme
  if (!theme) return null

  const currentValue = ensureString(attributeValue)

  return (
    <div className={`preset-input-editor scrivito_${theme}`}>
      <div className="preset-input-editor-presets">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            aria-current={currentValue === preset}
            className={[
              'preset-input-editor-preset',
              currentValue === preset
                ? 'preset-input-editor-preset-active'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            disabled={readOnly}
            onClick={() => updateAttributeValue(preset)}
          >
            {preset}
          </button>
        ))}
      </div>
      <input
        type="text"
        className="preset-input-editor-input"
        value={currentValue}
        placeholder={placeholder}
        disabled={readOnly}
        onChange={(event) => updateAttributeValue(event.target.value)}
      />
    </div>
  )
})
