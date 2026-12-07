import { useState } from 'react'
import {
  JsonEditorOptions,
  JsonPath,
  JsonValue,
  JsonValueType,
  typeOfValue,
} from './jsonTreeMutations'

const ALL_VALUE_TYPES: JsonValueType[] = [
  'string',
  'number',
  'boolean',
  'object',
  'array',
  'null',
]

// Derived from the full path rather than the label: a label is just the local
// key/index, which commonly repeats across the tree (e.g. "name" in every item
// of an array), so using it alone would produce duplicate ids. `/` is used as
// the path separator because encodeURIComponent never produces it, so it can't
// collide with an escaped path segment.
function fieldElementId(path: JsonPath): string {
  return `json-editor-field/${path
    .map((segment) => encodeURIComponent(String(segment)))
    .join('/')}`
}

type JsonNodeEditorProps = {
  value: JsonValue
  path: JsonPath
  options: JsonEditorOptions
  protectedKeys: string[]
  readOnly: boolean
  onSetValue: (path: JsonPath, value: JsonValue) => void
  onRemove: (path: JsonPath) => void
  onAddObjectField: (path: JsonPath, key: string, type: JsonValueType) => void
  onAddArrayItem: (path: JsonPath, type: JsonValueType) => void
  id?: string
}

export function JsonNodeEditor(props: JsonNodeEditorProps) {
  const { value, path, options, readOnly, onSetValue } = props
  const type = typeOfValue(value)

  if (type === 'object') {
    return (
      <ObjectNodeEditor
        {...props}
        value={value as { [key: string]: JsonValue }}
      />
    )
  }

  if (type === 'array') {
    return <ArrayNodeEditor {...props} value={value as JsonValue[]} />
  }

  return (
    <LeafNodeEditor
      value={value}
      type={type}
      readOnly={readOnly}
      placeholder={options.valuePlaceholder}
      onChange={(newValue) => onSetValue(path, newValue)}
      id={props.id}
    />
  )
}

function ObjectNodeEditor(
  props: JsonNodeEditorProps & { value: { [key: string]: JsonValue } },
) {
  const { value, path, options, protectedKeys, readOnly } = props
  const isRoot = path.length === 0
  const entries = Object.entries(value)

  return (
    <div className="json-editor-node json-editor-node--object">
      {entries.map(([key, childValue]) => {
        const childPath = [...path, key]
        const label = (isRoot ? options.keyLabels?.[key] : undefined) ?? key
        const isProtected = isRoot && protectedKeys.includes(key)

        return (
          <ChildRow
            {...props}
            key={key}
            label={label}
            value={childValue}
            childPath={childPath}
            canRemove={Boolean(options.allowRemovingFields) && !isProtected}
            removeTitle={`Remove ${label}`}
          />
        )
      })}
      {options.allowAddingFields && (
        <AddFieldForm
          allowedValueTypes={options.allowedValueTypes}
          existingKeys={entries.map(([key]) => key)}
          readOnly={readOnly}
          onAdd={(key, type) => props.onAddObjectField(path, key, type)}
        />
      )}
    </div>
  )
}

function ArrayNodeEditor(props: JsonNodeEditorProps & { value: JsonValue[] }) {
  const { value, path, options, readOnly } = props

  return (
    <div className="json-editor-node json-editor-node--array">
      {value.map((childValue, index) => {
        const childPath = [...path, index]

        return (
          <ChildRow
            {...props}
            key={index}
            label={`#${index + 1}`}
            value={childValue}
            childPath={childPath}
            canRemove={options.allowRemovingFields ?? false}
            removeTitle={`Remove item ${index + 1}`}
          />
        )
      })}
      {options.allowAddingFields && (
        <AddItemButton
          allowedValueTypes={options.allowedValueTypes}
          readOnly={readOnly}
          onAdd={(type) => props.onAddArrayItem(path, type)}
        />
      )}
    </div>
  )
}

function ChildRow(
  props: JsonNodeEditorProps & {
    label: string
    value: JsonValue
    childPath: JsonPath
    canRemove: boolean
    removeTitle: string
  },
) {
  const { label, value, childPath, canRemove, removeTitle, readOnly } = props
  const type = typeOfValue(value)
  // Boolean/null values are compact enough to live directly in the header row,
  // next to the label, instead of on their own full-width row below it.
  const isInlineType = type === 'boolean' || type === 'null'

  return (
    <div className="json-editor-field">
      <div className="json-editor-field-header">
        <label
          htmlFor={fieldElementId(childPath)}
          className="json-editor-field-label"
        >
          {label}
        </label>
        {isInlineType && (
          <LeafNodeEditor
            value={value}
            type={type}
            readOnly={readOnly}
            onChange={(newValue) => props.onSetValue(childPath, newValue)}
            id={fieldElementId(childPath)}
          />
        )}
        {canRemove && (
          <button
            type="button"
            className="json-editor-button json-editor-button--remove"
            title={removeTitle}
            disabled={readOnly}
            onClick={() => props.onRemove(childPath)}
          >
            −
          </button>
        )}
      </div>
      {!isInlineType && (
        <JsonNodeEditor
          {...props}
          value={value}
          path={childPath}
          id={fieldElementId(childPath)}
        />
      )}
    </div>
  )
}

function LeafNodeEditor({
  value,
  type,
  readOnly,
  placeholder,
  onChange,
  id,
}: {
  value: JsonValue
  type: JsonValueType
  readOnly: boolean
  placeholder?: string
  onChange: (value: JsonValue) => void
  id?: string
}) {
  if (type === 'boolean') {
    return (
      <input
        type="checkbox"
        className="json-editor-checkbox"
        checked={value === true}
        disabled={readOnly}
        onChange={(event) => onChange(event.target.checked)}
        id={id}
      />
    )
  }

  if (type === 'number') {
    return (
      <input
        type="number"
        className="json-editor-input"
        value={value as number}
        disabled={readOnly}
        onChange={(event) => onChange(Number(event.target.value))}
        id={id}
      />
    )
  }

  if (type === 'null') {
    return <span className="json-editor-null">null</span>
  }

  return (
    <input
      type="text"
      className="json-editor-input"
      value={value as string}
      placeholder={placeholder}
      disabled={readOnly}
      onChange={(event) => onChange(event.target.value)}
      id={id}
    />
  )
}

function AddFieldForm({
  existingKeys,
  allowedValueTypes,
  readOnly,
  onAdd,
}: {
  existingKeys: string[]
  allowedValueTypes?: JsonValueType[]
  readOnly: boolean
  onAdd: (key: string, type: JsonValueType) => void
}) {
  const [key, setKey] = useState('')
  const [type, setType] = useState<JsonValueType>('string')
  const types = allowedValueTypes ?? ALL_VALUE_TYPES
  const trimmedKey = key.trim()
  const canAdd =
    !readOnly && trimmedKey.length > 0 && !existingKeys.includes(trimmedKey)

  return (
    <div className="json-editor-add-field">
      <input
        type="text"
        className="json-editor-input"
        placeholder="New field name"
        value={key}
        disabled={readOnly}
        onChange={(event) => setKey(event.target.value)}
      />
      <select
        className="json-editor-select"
        value={type}
        disabled={readOnly}
        onChange={(event) => setType(event.target.value as JsonValueType)}
      >
        {types.map((valueType) => (
          <option key={valueType} value={valueType}>
            {valueType}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="json-editor-button json-editor-button--add"
        disabled={!canAdd}
        onClick={() => {
          onAdd(trimmedKey, type)
          setKey('')
        }}
      >
        + Add field
      </button>
    </div>
  )
}

function AddItemButton({
  allowedValueTypes,
  readOnly,
  onAdd,
}: {
  allowedValueTypes?: JsonValueType[]
  readOnly: boolean
  onAdd: (type: JsonValueType) => void
}) {
  const [type, setType] = useState<JsonValueType>('string')
  const types = allowedValueTypes ?? ALL_VALUE_TYPES

  return (
    <div className="json-editor-add-field">
      <select
        className="json-editor-select"
        value={type}
        disabled={readOnly}
        onChange={(event) => setType(event.target.value as JsonValueType)}
      >
        {types.map((valueType) => (
          <option key={valueType} value={valueType}>
            {valueType}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="json-editor-button json-editor-button--add"
        disabled={readOnly}
        onClick={() => onAdd(type)}
      >
        + Add item
      </button>
    </div>
  )
}
