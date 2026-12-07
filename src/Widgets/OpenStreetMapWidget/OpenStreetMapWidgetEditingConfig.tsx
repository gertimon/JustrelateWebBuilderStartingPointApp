import { provideEditingConfig, Widget } from 'scrivito'
import { OpenStreetMapWidget } from './OpenStreetMapWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'
import { JsonEditor } from 'src/Components/ScrivitoExtensions/JsonEditor/JsonEditor'
import { highlightColors, highlightColorTitles } from 'src/constants'

const legendBaseConfig = Object.fromEntries(
  highlightColors.map((color) => [color, '']),
)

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
        [
          'legend',
          {
            component: ({ widget }: { widget: Widget }) => (
              <JsonEditor
                widget={widget}
                attribute="legend"
                baseConfig={legendBaseConfig}
                options={{
                  keyLabels: highlightColorTitles,
                  allowAddingFields: false,
                  allowRemovingFields: false,
                }}
              />
            ),
          },
        ],
      ],
    },
    ...defaultWidgetPropertiesGroups,
  ],
  initialContent: {
    ...defaultWidgetInitialContent({}),
    clusterRadius: 80,
  },
})
