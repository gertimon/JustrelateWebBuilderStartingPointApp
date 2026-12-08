import { provideEditingConfig } from 'scrivito'
import { CollapsableWidget } from './CollapsableWidgetClass'
import { PanelWidget } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(CollapsableWidget, {
  title: 'Collapsable',
  description:
    'Shows a stack of expandable panels, e.g. for an FAQ or accordion.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    panels: { title: 'Panels' },
    accordion: {
      title: 'Accordion (only one panel open at a time)',
      description:
        'When enabled, opening a panel closes any other open panel.' +
        ' When disabled, multiple panels can be open at once.',
    },
  },
  properties: ['panels', 'accordion'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    panels: [
      new PanelWidget({ label: 'Panel 1' }),
      new PanelWidget({ label: 'Panel 2' }),
    ],
    accordion: true,
  },
})
