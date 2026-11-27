import { CampaignInstance } from './CampaignObjClass'

export function isCampaignActive(
  campaign: CampaignInstance,
  now = new Date(),
): boolean {
  const validFrom = campaign.get('validFrom')
  if (validFrom && now < validFrom) return false

  const validUntil = campaign.get('validUntil')
  if (validUntil && now > validUntil) return false

  return true
}
