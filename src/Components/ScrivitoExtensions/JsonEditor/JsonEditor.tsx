import { canEdit, connect, isComparisonActive, uiContext, Widget } from 'scrivito'
import './JsonEditor.scss'
import {
  JsonEditorOptions,
  JsonValue,
  addArrayItem,
  addObjectField,
  defaultValueForType,
  isPlainObject,
  removeAtPath,
  setAtPath,
} from './jsonTreeMutations'
import { JsonNodeEditor } from './JsonNodeEditor'

export const JsonEditor = connect(function JsonEditor({
  widget,
  attribute,
  baseConfig,
  options = {},
}: {
  widget: Widget
  attribute: string
  baseConfig: JsonValue
  options?: JsonEditorOptions
}) {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  const readOnly = !canEdit(widget.obj()) || isComparisonActive()

  const value = parseJsonValue(widget.get(attribute), baseConfig)
  const protectedKeys =
    typeof baseConfig === 'object' &&
    baseConfig !== null &&
    !Array.isArray(baseConfig)
      ? Object.keys(baseConfig)
      : []

  const persist = (newValue: JsonValue) => {
    if (readOnly) return
    widget.update({ [attribute]: JSON.stringify(newValue) })
  }

  return (
    <div className={`scrivito_${theme} json-editor`}>
      <JsonNodeEditor
        value={value}
        path={[]}
        options={options}
        protectedKeys={protectedKeys}
        readOnly={readOnly}
        onSetValue={(path, newValue) =>
          persist(setAtPath(value, path, newValue))
        }
        onRemove={(path) => persist(removeAtPath(value, path))}
        onAddObjectField={(path, key, type) =>
          persist(addObjectField(value, path, key, defaultValueForType(type)))
        }
        onAddArrayItem={(path, type) =>
          persist(addArrayItem(value, path, defaultValueForType(type)))
        }
      />
    </div>
  )
})

function parseJsonValue(raw: unknown, fallback: JsonValue): JsonValue {
  if (typeof raw !== 'string' || raw === '') return fallback

  let parsed: JsonValue
  try {
    parsed = JSON.parse(raw) as JsonValue
  } catch {
    console.warn(
      `JsonEditor: could not parse stored JSON, falling back to the base config. Value: ${raw}`,
    )
    return fallback
  }

  // Backfills top-level keys added to baseConfig after this value was first
  // saved, without touching keys the stored value already has (including
  // keys no longer present in baseConfig, which are left as ordinary data).
  return isPlainObject(parsed) && isPlainObject(fallback)
    ? { ...fallback, ...parsed }
    : parsed
}
