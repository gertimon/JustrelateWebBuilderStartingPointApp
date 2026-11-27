import { provideWidgetClass } from 'scrivito'

export const CampaignContentWidget = provideWidgetClass(
  'CampaignContentWidget',
  {
    onlyInside: 'CampaignWidget',
    attributes: {
      parameterValue: 'string',
      content: 'widgetlist',
    },
    extractTextAttributes: ['content'],
  },
)

export type CampaignContentWidgetInstance = InstanceType<
  typeof CampaignContentWidget
>
