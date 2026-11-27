import { provideEditingConfig } from 'scrivito'
import { Campaign } from './CampaignObjClass'

provideEditingConfig(Campaign, {
  title: 'Campaign',
  attributes: {
    title: {
      title: 'Title',
      description: 'Helps editors identify this campaign.',
    },
    validFrom: {
      title: 'Valid from',
      description: 'Leave empty for no start date.',
    },
    validUntil: {
      title: 'Valid until',
      description: 'Leave empty for no end date.',
    },
    parameterName: {
      title: 'URL parameter name',
      description: 'E.g. "campaign" for a URL like "?campaign=summer".',
    },
    validParameterValues: {
      title: 'Valid parameter values',
      description:
        'The URL parameter values that belong to this campaign, e.g. "summer".',
    },
  },
  properties: [
    'title',
    'validFrom',
    'validUntil',
    'parameterName',
    'validParameterValues',
  ],
})
