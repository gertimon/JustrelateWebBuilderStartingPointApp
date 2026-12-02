import { provideWidgetClass } from 'scrivito'
import { highlightColors } from 'src/constants'

export const MarkerWidget = provideWidgetClass('MarkerWidget', {
  onlyInside: 'OpenStreetMapWidget',
  attributes: {
    address: 'string',
    lat: 'float',
    lon: 'float',
    headline: 'string',
    content: 'html',
    link: 'link',
    color: ['enum', { values: highlightColors }],
  },
  extractTextAttributes: ['content', 'address'],
})

export type MarkerWidgetInstance = InstanceType<typeof MarkerWidget>
