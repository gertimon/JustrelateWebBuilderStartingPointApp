import { useEffect, useState } from 'react'
import {
  ContentTag,
  Widget,
  WidgetTag,
  isInPlaceEditingActive,
  load,
  provideComponent,
  connect,
} from 'scrivito'
import { CampaignContentWidgetInstance } from 'src/Widgets/CampaignContentWidget/CampaignContentWidgetClass'
import { widgetSpacingStyle } from 'src/utils/widgetSpacingStyle'
import { CampaignWidget } from './CampaignWidgetClass'
import { pickActiveCampaignContent } from './pickActiveCampaignContent'

export const CampaignWidgetComponent = ({ widget }: { widget: Widget }) => {
  const items = widget.get('content') as CampaignContentWidgetInstance[]
  const [active, setActive] = useState(() => items[0])
  const widgetId = widget.id()

  useEffect(() => {
    load(() =>
      pickActiveCampaignContent(
        widget.get('content') as CampaignContentWidgetInstance[],
        new URLSearchParams(window.location.search),
      ),
    ).then(setActive)
    // `widget.get('content')` returns a new array wrapper on every call, so
    // depending on it directly would retrigger this effect on every render.
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [widgetId])

  if (isInPlaceEditingActive() || items.length === 0) {
    return (
      <WidgetTag
        className="widget campaign-widget"
        style={widgetSpacingStyle(widget)}
      >
        <ContentTag content={widget} attribute="content" />
      </WidgetTag>
    )
  }

  if (!active) return null

  return (
    <WidgetTag
      className="widget campaign-widget"
      style={widgetSpacingStyle(widget)}
    >
      <ContentTag content={active} attribute="content" />
    </WidgetTag>
  )
}
provideComponent(CampaignWidget, connect(CampaignWidgetComponent))
