export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue }

export type JsonValueType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'null'
  | 'object'
  | 'array'

export type JsonPath = Array<string | number>

export type JsonEditorOptions = {
  /** Whether new object fields / array items can be added anywhere in the tree. Default: false. */
  allowAddingFields?: boolean
  /** Whether fields/items can be removed. Keys that exist in the base config are never removable. Default: false. */
  allowRemovingFields?: boolean
  /** Display label per top-level object key, falling back to the raw key. */
  keyLabels?: Record<string, string>
  /** Placeholder shown in empty string-value inputs. */
  valuePlaceholder?: string
  /** Value types selectable when adding a new field/item. Default: all types. */
  allowedValueTypes?: JsonValueType[]
}

export function typeOfValue(value: JsonValue): JsonValueType {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  return typeof value as 'string' | 'number' | 'boolean' | 'object'
}

export function defaultValueForType(type: JsonValueType): JsonValue {
  switch (type) {
    case 'string':
      return ''
    case 'number':
      return 0
    case 'boolean':
      return false
    case 'null':
      return null
    case 'object':
      return {}
    case 'array':
      return []
  }
}

export function isPlainObject(
  value: JsonValue | undefined,
): value is { [key: string]: JsonValue } {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function headAndTail(
  path: JsonPath,
): { key: string | number; rest: JsonPath } | null {
  const [key, ...rest] = path
  return key === undefined ? null : { key, rest }
}

export function getAtPath(
  value: JsonValue,
  path: JsonPath,
): JsonValue | undefined {
  let current: JsonValue | undefined = value
  for (const key of path) {
    if (current === undefined) return undefined
    if (typeof key === 'number') {
      current = Array.isArray(current) ? current[key] : undefined
    } else {
      current = isPlainObject(current) ? current[key] : undefined
    }
  }
  return current
}

export function setAtPath(
  value: JsonValue,
  path: JsonPath,
  newValue: JsonValue,
): JsonValue {
  const head = headAndTail(path)
  if (!head) return newValue
  const { key, rest } = head

  if (typeof key === 'number') {
    const array = Array.isArray(value) ? [...value] : []
    array[key] = setAtPath(array[key] ?? null, rest, newValue)
    return array
  }

  const object = isPlainObject(value) ? { ...value } : {}
  object[key] = setAtPath(object[key] ?? null, rest, newValue)
  return object
}

export function removeAtPath(value: JsonValue, path: JsonPath): JsonValue {
  const head = headAndTail(path)
  if (!head) return value
  const { key, rest } = head

  if (rest.length === 0) {
    if (typeof key === 'number') {
      if (!Array.isArray(value)) return value
      const array = [...value]
      array.splice(key, 1)
      return array
    }

    if (!isPlainObject(value)) return value
    const { [key]: _removed, ...restObject } = value
    return restObject
  }

  const child = getAtPath(value, [key])
  if (child === undefined) return value
  return setAtPath(value, [key], removeAtPath(child, rest))
}

export function addObjectField(
  value: JsonValue,
  path: JsonPath,
  key: string,
  fieldValue: JsonValue,
): JsonValue {
  const target = path.length === 0 ? value : getAtPath(value, path)
  const object = isPlainObject(target) ? target : {}
  const newObject = { ...object, [key]: fieldValue }
  return path.length === 0 ? newObject : setAtPath(value, path, newObject)
}

export function addArrayItem(
  value: JsonValue,
  path: JsonPath,
  itemValue: JsonValue,
): JsonValue {
  const target = path.length === 0 ? value : getAtPath(value, path)
  const array = Array.isArray(target) ? target : []
  const newArray = [...array, itemValue]
  return path.length === 0 ? newArray : setAtPath(value, path, newArray)
}
