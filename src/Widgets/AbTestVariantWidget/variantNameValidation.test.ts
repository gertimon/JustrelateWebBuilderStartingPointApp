import { AbTestGroup } from 'src/Objs/AbTestGroup/AbTestGroupObjClass'
import { variantNameValidation } from './variantNameValidation'

describe('variantNameValidation', () => {
  it('is valid when no test group is set', () => {
    expect(variantNameValidation('C', undefined)).toBeNull()
  })

  it('is valid when the test group has no variant names', () => {
    const testGroup = AbTestGroup.create({})

    expect(variantNameValidation('A', testGroup)).toBeNull()
  })

  it('is valid when the variant name matches one of the test group’s variant names', () => {
    const testGroup = AbTestGroup.create({ variantNames: ['A', 'B'] })

    expect(variantNameValidation('A', testGroup)).toBeNull()
  })

  it('warns when the variant name does not match any of the test group’s variant names', () => {
    const testGroup = AbTestGroup.create({ variantNames: ['A', 'B'] })

    expect(variantNameValidation('C', testGroup)).toEqual({
      message: '"C" is not one of the test group\'s variant names (A, B).',
      severity: 'warning',
    })
  })
})
