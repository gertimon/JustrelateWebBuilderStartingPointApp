import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const OpenStreetMapWidget = provideWidgetClass('OpenStreetMapWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    markers: ['widgetlist', { only: 'MarkerWidget' }],
    clusterRadius: 'integer',
    legend: 'string',
  },
  extractTextAttributes: ['markers', 'legend'],
})

export type OpenStreetMapWidgetInstance = InstanceType<
  typeof OpenStreetMapWidget
>
