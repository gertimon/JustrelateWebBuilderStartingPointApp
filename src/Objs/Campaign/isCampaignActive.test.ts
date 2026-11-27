import { Campaign } from './CampaignObjClass'
import { isCampaignActive } from './isCampaignActive'

describe('isCampaignActive', () => {
  it('is active when no validFrom/validUntil is set', () => {
    const campaign = Campaign.create({})

    expect(isCampaignActive(campaign)).toBe(true)
  })

  it('is inactive before validFrom', () => {
    const campaign = Campaign.create({ validFrom: new Date('2026-06-01') })

    expect(isCampaignActive(campaign, new Date('2026-05-31'))).toBe(false)
    expect(isCampaignActive(campaign, new Date('2026-06-02'))).toBe(true)
  })

  it('is inactive after validUntil', () => {
    const campaign = Campaign.create({ validUntil: new Date('2026-06-30') })

    expect(isCampaignActive(campaign, new Date('2026-07-01'))).toBe(false)
    expect(isCampaignActive(campaign, new Date('2026-06-29'))).toBe(true)
  })

  it('is active between validFrom and validUntil', () => {
    const campaign = Campaign.create({
      validFrom: new Date('2026-06-01'),
      validUntil: new Date('2026-06-30'),
    })

    expect(isCampaignActive(campaign, new Date('2026-06-15'))).toBe(true)
  })
})
