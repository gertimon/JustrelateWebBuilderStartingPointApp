import { CampaignInstance } from 'src/Objs/Campaign/CampaignObjClass'
import { isCampaignActive } from 'src/Objs/Campaign/isCampaignActive'
import { CampaignContentWidgetInstance } from 'src/Widgets/CampaignContentWidget/CampaignContentWidgetClass'

export function pickActiveCampaignContent(
  items: CampaignContentWidgetInstance[],
  searchParams: URLSearchParams,
  now = new Date(),
): CampaignContentWidgetInstance | undefined {
  if (items.length === 0) return undefined

  const match = items.find((item) => {
    const campaign = item.container().get('campaign') as
      CampaignInstance | undefined
    const parameterValue = item.get('parameterValue') as string
    if (!campaign || !parameterValue) return false

    const parameterName = campaign.get('parameterName') as string
    if (!parameterName) return false
    if (searchParams.get(parameterName) !== parameterValue) return false

    return isCampaignActive(campaign, now)
  })

  return match ?? items[0]
}
