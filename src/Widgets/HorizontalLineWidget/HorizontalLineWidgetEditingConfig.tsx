import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { HorizontalLineWidget } from './HorizontalLineWidgetClass'
import { PresetInputEditor } from 'src/Components/ScrivitoExtensions/PresetInputEditor/PresetInputEditor'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

const thicknessPresets = ['1px', '2px', '3px', '4px', '5px']

provideEditingConfig(HorizontalLineWidget, {
  title: 'Horizontal line',
  description: 'A horizontal divider line, optionally with a centered logo.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    thickness: {
      title: 'Thickness',
      description: 'Default: 1px',
    },
    showLogo: {
      title: 'Show logo?',
      description: 'Display a logo centered on top of the line.',
    },
    logo: {
      title: 'Logo (optional)',
      description: 'If empty, the favicon is shown instead.',
    },
  },
  properties: (widget) => [
    [
      'thickness',
      {
        component: ({ widget }: { widget: Widget }) => (
          <PresetInputEditor
            attributeValue={widget.get('thickness')}
            presets={thicknessPresets}
            placeholder="e.g. 1px or 0.5rem"
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            updateAttributeValue={(thickness: string) =>
              widget.update({ thickness })
            }
          />
        ),
      },
    ],
    'showLogo',
    ...(widget.get('showLogo') ? (['logo'] as const) : []),
  ],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    thickness: '1px',
    showLogo: false,
  },
})
