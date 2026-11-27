import {
  ContentTag,
  Widget,
  WidgetTag,
  connect,
  isInPlaceEditingActive,
  load,
  provideComponent,
} from 'scrivito'
import { CampaignInstance } from 'src/Objs/Campaign/CampaignObjClass'
import { CampaignContentWidget } from './CampaignContentWidgetClass'
import { useEffect, useState } from 'react'

export const CampaignContentWidgetComponent = ({
  widget,
}: {
  widget: Widget
}) => {
  const [campaign, setCampaign] = useState<CampaignInstance | undefined>(
    undefined,
  )
  const widgetId = widget.id()

  useEffect(() => {
    load(
      () => widget.container()?.get('campaign') as CampaignInstance | undefined,
    ).then(setCampaign)
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [widgetId])

  return (
    <WidgetTag className="widget campaign-content-widget">
      {isInPlaceEditingActive() && (
        <div className="campaign-content-widget__label">
          {(campaign?.get('title') as string) || 'No campaign selected'}
          {' — '}
          {(widget?.get('parameterValue') as string) || 'no value'}
        </div>
      )}
      <ContentTag content={widget} attribute="content" />
    </WidgetTag>
  )
}
provideComponent(CampaignContentWidget, connect(CampaignContentWidgetComponent))
