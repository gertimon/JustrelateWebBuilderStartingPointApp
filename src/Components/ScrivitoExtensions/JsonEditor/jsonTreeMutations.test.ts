import {
  addArrayItem,
  addObjectField,
  defaultValueForType,
  getAtPath,
  removeAtPath,
  setAtPath,
  typeOfValue,
} from './jsonTreeMutations'

describe('typeOfValue', () => {
  it('classifies every JSON value shape', () => {
    expect(typeOfValue('a')).toBe('string')
    expect(typeOfValue(1)).toBe('number')
    expect(typeOfValue(true)).toBe('boolean')
    expect(typeOfValue(null)).toBe('null')
    expect(typeOfValue([])).toBe('array')
    expect(typeOfValue({})).toBe('object')
  })
})

describe('defaultValueForType', () => {
  it('returns a sensible empty value for every type', () => {
    expect(defaultValueForType('string')).toBe('')
    expect(defaultValueForType('number')).toBe(0)
    expect(defaultValueForType('boolean')).toBe(false)
    expect(defaultValueForType('null')).toBeNull()
    expect(defaultValueForType('object')).toEqual({})
    expect(defaultValueForType('array')).toEqual([])
  })
})

describe('getAtPath', () => {
  it('reads nested object and array values', () => {
    const value = { a: { b: [1, 2, { c: 'x' }] } }

    expect(getAtPath(value, ['a', 'b', 2, 'c'])).toBe('x')
  })

  it('returns undefined for a missing path', () => {
    expect(getAtPath({ a: 1 }, ['b', 'c'])).toBeUndefined()
  })

  it('returns the value itself for an empty path', () => {
    expect(getAtPath('x', [])).toBe('x')
  })
})

describe('setAtPath', () => {
  it('sets a nested value without mutating the original', () => {
    const value = { a: { b: 1 } }
    const result = setAtPath(value, ['a', 'b'], 2)

    expect(result).toEqual({ a: { b: 2 } })
    expect(value).toEqual({ a: { b: 1 } })
  })

  it('creates intermediate objects as needed', () => {
    expect(setAtPath({}, ['a', 'b'], 1)).toEqual({ a: { b: 1 } })
  })

  it('sets an array index', () => {
    expect(setAtPath({ a: [1, 2] }, ['a', 1], 9)).toEqual({ a: [1, 9] })
  })

  it('replaces the whole value for an empty path', () => {
    expect(setAtPath({ a: 1 }, [], 'new')).toBe('new')
  })
})

describe('removeAtPath', () => {
  it('removes an object key without mutating the original', () => {
    const value = { a: 1, b: 2 }
    const result = removeAtPath(value, ['a'])

    expect(result).toEqual({ b: 2 })
    expect(value).toEqual({ a: 1, b: 2 })
  })

  it('removes an array item', () => {
    expect(removeAtPath({ a: [1, 2, 3] }, ['a', 1])).toEqual({ a: [1, 3] })
  })

  it('removes a nested key', () => {
    expect(removeAtPath({ a: { b: 1, c: 2 } }, ['a', 'b'])).toEqual({
      a: { c: 2 },
    })
  })

  it('is a no-op for a missing path', () => {
    const value = { a: 1 }
    expect(removeAtPath(value, ['missing', 'x'])).toEqual(value)
  })
})

describe('addObjectField', () => {
  it('adds a field to the root object', () => {
    expect(addObjectField({ a: 1 }, [], 'b', 2)).toEqual({ a: 1, b: 2 })
  })

  it('adds a field to a nested object', () => {
    expect(addObjectField({ a: {} }, ['a'], 'b', 2)).toEqual({ a: { b: 2 } })
  })
})

describe('addArrayItem', () => {
  it('appends an item to the root array', () => {
    expect(addArrayItem([1, 2], [], 3)).toEqual([1, 2, 3])
  })

  it('appends an item to a nested array', () => {
    expect(addArrayItem({ a: [1] }, ['a'], 2)).toEqual({ a: [1, 2] })
  })
})
