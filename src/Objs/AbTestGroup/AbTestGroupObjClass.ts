import { provideObjClass } from 'scrivito'

export const AbTestGroup = provideObjClass('AbTestGroup', {
  attributes: {
    title: 'string',
    variantNames: 'stringlist',
  },
})

export type AbTestGroupInstance = InstanceType<typeof AbTestGroup>
