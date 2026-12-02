import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const OpenStreetMapWidget = provideWidgetClass('OpenStreetMapWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    markers: ['widgetlist', { only: 'MarkerWidget' }],
    clusterRadius: 'integer',
    legendPrimary: 'string',
    legendSecondary: 'string',
    legendSuccess: 'string',
    legendInfo: 'string',
    legendWarning: 'string',
    legendDanger: 'string',
  },
  extractTextAttributes: [
    'markers',
    'legendPrimary',
    'legendSecondary',
    'legendSuccess',
    'legendInfo',
    'legendWarning',
    'legendDanger',
  ],
})

export type OpenStreetMapWidgetInstance = InstanceType<
  typeof OpenStreetMapWidget
>
