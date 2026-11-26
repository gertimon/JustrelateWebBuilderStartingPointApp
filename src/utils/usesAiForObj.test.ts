import { Image } from 'src/Objs/Image/ImageObjClass'
import { usesAiForObj } from './usesAiForObj'

describe('usesAiForObj', () => {
  it("returns the image's usesAi value", () => {
    const image = Image.create({ usesAi: 'generated' })

    expect(usesAiForObj(image)).toBe('generated')
  })

  it('returns "no" when usesAi is not set', () => {
    const image = Image.create({})

    expect(usesAiForObj(image)).toBe('no')
  })

  it('returns "no" for non-Image input', () => {
    expect(usesAiForObj(null)).toBe('no')
    expect(usesAiForObj({})).toBe('no')
  })
})
