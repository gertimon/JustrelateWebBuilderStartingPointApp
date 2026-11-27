import { render, screen } from '@testing-library/react'
import * as Scrivito from 'scrivito'
import { Campaign } from 'src/Objs/Campaign/CampaignObjClass'
import { Page } from 'src/Objs/Page/PageObjClass'
import { CampaignContentWidget } from 'src/Widgets/CampaignContentWidget/CampaignContentWidgetClass'
import 'src/Widgets/CampaignContentWidget/CampaignContentWidgetComponent'
import { HeadlineWidget } from 'src/Widgets/HeadlineWidget/HeadlineWidgetClass'
import 'src/Widgets/HeadlineWidget/HeadlineWidgetComponent'
import { CampaignWidget } from './CampaignWidgetClass'
import { CampaignWidgetComponent } from './CampaignWidgetComponent'

vi.spyOn(Scrivito, 'currentPage').mockReturnValue({
  language: () => 'de',
  siteId: () => 'de',
} as unknown as Scrivito.Obj)

function makeWidget() {
  const campaign = Campaign.create({ parameterName: 'campaign' })
  const widget = new CampaignWidget({
    campaign,
    content: [
      new CampaignContentWidget({
        parameterValue: 'summer',
        content: [new HeadlineWidget({ headline: 'Summer content' })],
      }),
      new CampaignContentWidget({
        parameterValue: 'winter',
        content: [new HeadlineWidget({ headline: 'Winter content' })],
      }),
    ],
  })
  Page.create({ body: [widget] })
  return widget
}

describe('CampaignWidgetComponent', () => {
  afterEach(() => window.history.pushState({}, '', '/'))

  it('renders every campaign content item while editing', () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(true)
    const widget = makeWidget()

    render(<CampaignWidgetComponent widget={widget} />)

    expect(screen.getByText('Summer content')).toBeInTheDocument()
    expect(screen.getByText('Winter content')).toBeInTheDocument()
  })

  it('renders the content matching the URL parameter live', async () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    window.history.pushState({}, '', '/?campaign=winter')
    const widget = makeWidget()

    render(<CampaignWidgetComponent widget={widget} />)

    expect(await screen.findByText('Winter content')).toBeInTheDocument()
    expect(screen.queryByText('Summer content')).not.toBeInTheDocument()
  })

  it('falls back to the first content item when nothing matches', async () => {
    vi.spyOn(Scrivito, 'isInPlaceEditingActive').mockReturnValue(false)
    window.history.pushState({}, '', '/?campaign=unknown')
    const widget = makeWidget()

    render(<CampaignWidgetComponent widget={widget} />)

    expect(await screen.findByText('Summer content')).toBeInTheDocument()
    expect(screen.queryByText('Winter content')).not.toBeInTheDocument()
  })
})
