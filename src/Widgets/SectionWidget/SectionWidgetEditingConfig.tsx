import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { SectionWidget } from './SectionWidgetClass'
import { ClassPicker } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'
import { backgroundColorPickerItems } from 'src/constants'
import Thumbnail from './thumbnail.svg'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'
import {
  defaultWidgetFallbacks,
  registerWidgetSpacingFallbacks,
} from 'src/Widgets/widgetSpacingFallbacks'

export const sectionWidgetSpacingFallbacks: Partial<
  typeof defaultWidgetFallbacks
> = {
  paddingTop: '3rem',
  paddingBottom: '3rem',
}

registerWidgetSpacingFallbacks('SectionWidget', sectionWidgetSpacingFallbacks)

provideEditingConfig(SectionWidget, {
  title: 'Section',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    backgroundColor: {
      title: 'Background color',
      description: 'Default: Transparent',
    },
  },
  properties: () => [
    [
      'backgroundColor',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ClassPicker
            attributeValue={widget.get('backgroundColor')}
            items={backgroundColorPickerItems}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            options={{ text: 'Lorem', size: 'medium' }}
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
    ...defaultWidgetInitialContent({
      marginBottom: '0',
    }),
    backgroundColor: 'transparent',
  },
})
