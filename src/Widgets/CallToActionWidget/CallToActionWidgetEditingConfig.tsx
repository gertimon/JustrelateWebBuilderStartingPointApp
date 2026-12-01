import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { CallToActionWidget } from './CallToActionWidgetClass'
import { ClassPicker } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'
import { highlightColorPickerItems } from 'src/constants'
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
  properties: () => [
    'destination',
    [
      'color',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ClassPicker
            attributeValue={widget.get('color')}
            items={highlightColorPickerItems}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            options={{ text: 'Lorem', size: 'medium' }}
            updateAttributeValue={(color: string) => widget.update({ color })}
          />
        ),
      },
    ],
    'size',
    'alignment',
    'fullWidth',
  ],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({ marginBottom: '' }),
    color: 'primary',
    alignment: 'left',
  },
})
