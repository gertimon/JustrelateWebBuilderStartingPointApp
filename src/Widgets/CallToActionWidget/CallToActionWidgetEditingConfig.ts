import { provideEditingConfig } from 'scrivito'
import { CallToActionWidget } from './CallToActionWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(CallToActionWidget, {
  title: 'Call to Action',
  description: 'A prominent button linking to a page, file or URL.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    destination: {
      title: 'Destination',
      description:
        'The page, file or URL to link to. The link title is used as the button text.',
    },
    color: {
      title: 'Color',
      description: 'Default: Primary color',
      values: [
        { value: 'primary', title: 'Primary color' },
        { value: 'secondary', title: 'Secondary color' },
        { value: 'success', title: 'Success' },
        { value: 'info', title: 'Info' },
        { value: 'warning', title: 'Warning' },
        { value: 'danger', title: 'Danger' },
      ],
    },
    alignment: {
      title: 'Alignment',
      description: 'Default: Left',
      values: [
        { value: 'left', title: 'Left' },
        { value: 'center', title: 'Center' },
        { value: 'right', title: 'Right' },
      ],
    },
    fullWidth: {
      title: 'Full width?',
      description: 'Stretch the button to the maximum available width.',
    },
  },
  properties: ['destination', 'color', 'size', 'alignment', 'fullWidth'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({ marginBottom: '' }),
    color: 'primary',
    alignment: 'left',
  },
})
