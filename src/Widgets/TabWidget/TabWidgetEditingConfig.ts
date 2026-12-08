import { provideEditingConfig } from 'scrivito'
import { TabWidget } from './TabWidgetClass'
import { PanelWidget } from 'src/Widgets/PanelWidget/PanelWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(TabWidget, {
  title: 'Tabs',
  description: 'Shows one panel at a time, switched via a row of tabs.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    panels: { title: 'Tabs' },
  },
  properties: ['panels'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    panels: [
      new PanelWidget({ label: 'Tab 1' }),
      new PanelWidget({ label: 'Tab 2' }),
    ],
  },
})
