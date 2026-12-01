import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { BoxWidget } from './BoxWidgetClass'
import { ClassPicker } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'
import { backgroundColorPickerItems } from 'src/constants'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(BoxWidget, {
  title: 'Box',
  description: 'A content box with background, shadow and rounded corners.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    backgroundColor: {
      title: 'Background color',
      description: 'Default: White',
    },
  },
  properties: [
    [
      'backgroundColor',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ClassPicker
            attributeValue={widget.get('backgroundColor')}
            items={backgroundColorPickerItems}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            updateAttributeValue={(backgroundColor: string) =>
              widget.update({ backgroundColor })
            }
          />
        ),
      },
    ],
  ],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    backgroundColor: 'white',
  },
})
