import { Widget } from 'scrivito'
import { SpacingEditor } from 'src/Components/ScrivitoExtensions/SpacingEditor/SpacingEditor'

export { defaultWidgetFallbacks } from 'src/Widgets/widgetSpacingFallbacks'

const spacingDescription = 'CSS length value, e.g. 1rem or 20px.'

export const defaultWidgetEditingConfigAttributes = {
  marginTop: {
    title: 'Margin top',
    description: spacingDescription,
  },
  marginBottom: {
    title: 'Margin bottom',
    description: `${spacingDescription} Default: 1rem`,
  },
  paddingTop: {
    title: 'Padding top',
    description: spacingDescription,
  },
  paddingBottom: {
    title: 'Padding bottom',
    description: spacingDescription,
  },
  paddingLeft: {
    title: 'Padding left',
    description: spacingDescription,
  },
  paddingRight: {
    title: 'Padding right',
    description: spacingDescription,
  },
}

export const defaultWidgetInitialContent = ({
  marginTop = '',
  marginBottom = '',
  paddingTop = '',
  paddingBottom = '',
  paddingLeft = '',
  paddingRight = '',
}) =>
  ({
    marginTop,
    marginBottom,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
  }) as const

export const defaultWidgetPropertiesGroups = [
  {
    title: 'Spacing',
    key: 'spacing-group',
    properties: [
      [
        'marginTop',
        {
          component: ({ widget }: { widget: Widget }) => (
            <SpacingEditor widget={widget} />
          ),
        },
      ],
    ],
  },
] as const
