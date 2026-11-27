import { provideEditingConfig } from 'scrivito'
import { CampaignContentWidget } from 'src/Widgets/CampaignContentWidget/CampaignContentWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'
import { CampaignWidget } from './CampaignWidgetClass'

provideEditingConfig(CampaignWidget, {
  title: 'Campaign',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    campaign: {
      title: 'Campaign',
      description: 'The campaign this widget should react to.',
    },
    content: { title: 'Campaign content' },
  },
  properties: ['campaign'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    content: [new CampaignContentWidget({})],
  },
})
