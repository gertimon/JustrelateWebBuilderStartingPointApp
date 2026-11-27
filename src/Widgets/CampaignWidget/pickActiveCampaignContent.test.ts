import { Campaign, CampaignInstance } from 'src/Objs/Campaign/CampaignObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { CampaignContentWidget } from 'src/Widgets/CampaignContentWidget/CampaignContentWidgetClass'
import { CampaignWidget } from './CampaignWidgetClass'
import { pickActiveCampaignContent } from './pickActiveCampaignContent'

function makeItems(
  campaign: CampaignInstance,
  items: ConstructorParameters<typeof CampaignContentWidget>[0][],
) {
  const widgets = items.map((item) => new CampaignContentWidget(item))
  Page.create({ body: [new CampaignWidget({ campaign, content: widgets })] })
  return widgets
}

describe('pickActiveCampaignContent', () => {
  it('returns undefined when there are no items', () => {
    expect(pickActiveCampaignContent([], new URLSearchParams())).toBeUndefined()
  })

  it('falls back to the first item when nothing matches', () => {
    const campaign = Campaign.create({ parameterName: 'campaign' })
    const items = makeItems(campaign, [
      { parameterValue: 'summer' },
      { parameterValue: 'winter' },
    ])

    const picked = pickActiveCampaignContent(
      items,
      new URLSearchParams('campaign=unknown'),
    )

    expect(picked).toBe(items[0])
  })

  it('returns the item matching the URL parameter', () => {
    const campaign = Campaign.create({ parameterName: 'campaign' })
    const items = makeItems(campaign, [
      { parameterValue: 'summer' },
      { parameterValue: 'winter' },
    ])

    const picked = pickActiveCampaignContent(
      items,
      new URLSearchParams('campaign=winter'),
    )

    expect(picked).toBe(items[1])
  })

  it('ignores a match whose campaign is not currently active', () => {
    const campaign = Campaign.create({
      parameterName: 'campaign',
      validUntil: new Date('2020-01-01'),
    })
    const items = makeItems(campaign, [
      { parameterValue: 'summer' },
      { parameterValue: 'winter' },
    ])

    const picked = pickActiveCampaignContent(
      items,
      new URLSearchParams('campaign=winter'),
      new Date('2026-01-01'),
    )

    expect(picked).toBe(items[0])
  })
})
