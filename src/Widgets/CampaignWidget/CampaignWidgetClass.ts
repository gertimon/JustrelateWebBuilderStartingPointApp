import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const CampaignWidget = provideWidgetClass('CampaignWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    campaign: ['reference', { only: 'Campaign' }],
    content: ['widgetlist', { only: 'CampaignContentWidget' }],
  },
})

export type CampaignWidgetInstance = InstanceType<typeof CampaignWidget>
