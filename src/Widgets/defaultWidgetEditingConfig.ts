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
  marginBottom = '1rem',
  paddingTop = '',
  paddingBottom = '',
}) =>
  ({
    marginBottom,
    paddingTop,
    paddingBottom,
  }) as const

export const defaultWidgetPropertiesGroups = [
  {
    title: 'Spacing',
    key: 'spacing-group',
    properties: [
      'marginTop',
      'marginBottom',
      'paddingTop',
      'paddingBottom',
      'paddingLeft',
      'paddingRight',
    ],
  },
] as const
