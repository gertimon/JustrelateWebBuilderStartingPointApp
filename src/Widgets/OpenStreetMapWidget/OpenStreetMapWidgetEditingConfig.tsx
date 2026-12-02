import { provideEditingConfig } from 'scrivito'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(OpenStreetMapWidget, {
  title: 'OpenStreetMap',
  description: 'A map with one or more markers, powered by OpenStreetMap.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    markers: { title: 'Markers' },
    clusterRadius: {
      title: 'Cluster radius (pixels)',
      description:
        'Markers within this pixel distance of each other are grouped into' +
        ' a cluster. Set to 0 to disable clustering. Default: 80.',
    },
    legendPrimary: { title: 'Legend: Primary color' },
    legendSecondary: { title: 'Legend: Secondary color' },
    legendSuccess: { title: 'Legend: Success color' },
    legendInfo: { title: 'Legend: Info color' },
    legendWarning: { title: 'Legend: Warning color' },
    legendDanger: { title: 'Legend: Danger color' },
  },
  propertiesGroups: [
    {
      title: 'Markers',
      key: 'openstreetmap-markers',
      properties: ['markers'],
    },
    {
      title: 'Options',
      key: 'openstreetmap-options',
      properties: ['clusterRadius'],
    },
    {
      title: 'Legend',
      key: 'openstreetmap-legend',
      properties: [
        'legendPrimary',
        'legendSecondary',
        'legendSuccess',
        'legendInfo',
        'legendWarning',
        'legendDanger',
      ],
    },
    ...defaultWidgetPropertiesGroups,
  ],
  initialContent: {
    ...defaultWidgetInitialContent({}),
    clusterRadius: 80,
  },
})
