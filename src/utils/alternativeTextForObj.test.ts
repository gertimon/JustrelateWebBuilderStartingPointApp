import { Image } from 'src/Objs/Image/ImageObjClass'
import { alternativeTextForObj } from './alternativeTextForObj'

describe('alternativeTextForObj', () => {
  it("returns the obj's alternative text", () => {
    const image = Image.create({ alternativeText: 'A cat' })

    expect(alternativeTextForObj(image)).toBe('A cat')
  })

  it('returns an empty string when alternative text is not set', () => {
    const image = Image.create({})

    expect(alternativeTextForObj(image)).toBe('')
  })

  it('returns an empty string for non-Obj input', () => {
    expect(alternativeTextForObj(null)).toBe('')
    expect(alternativeTextForObj('not an obj')).toBe('')
  })
})
