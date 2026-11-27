import { provideEditingConfig } from 'scrivito'
import { CampaignInstance } from 'src/Objs/Campaign/CampaignObjClass'
import { CampaignContentWidget } from './CampaignContentWidgetClass'

provideEditingConfig(CampaignContentWidget, {
  title: 'Campaign content',
  attributes: {
    parameterValue: {
      title: 'Parameter value',
      description:
        'The URL parameter value for which this content is shown, e.g. "summer".',
    },
    content: { title: 'Content' },
  },
  properties: ['parameterValue'],
  validations: [
    [
      'parameterValue',
      (rawParameterValue, { widget }) => {
        const parameterValue = rawParameterValue as string
        const campaign = widget.container().get('campaign') as
          CampaignInstance | undefined
        const validValues = (campaign?.get('validParameterValues') ??
          []) as string[]
        if (!campaign || !parameterValue || validValues.length === 0) {
          return null
        }

        if (!validValues.includes(parameterValue)) {
          return {
            message: `"${parameterValue}" is not one of the campaign's valid parameter values.`,
            severity: 'warning',
          }
        }

        return null
      },
    ],
  ],
})
