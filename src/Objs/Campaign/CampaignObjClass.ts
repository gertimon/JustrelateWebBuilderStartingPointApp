import { provideObjClass } from 'scrivito'

export const Campaign = provideObjClass('Campaign', {
  attributes: {
    title: 'string',
    validFrom: 'date',
    validUntil: 'date',
    parameterName: 'string',
    validParameterValues: 'stringlist',
  },
})

export type CampaignInstance = InstanceType<typeof Campaign>
