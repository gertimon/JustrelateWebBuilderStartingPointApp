import { provideEditingConfig } from 'scrivito'
import { PanelWidget } from './PanelWidgetClass'

provideEditingConfig(PanelWidget, {
  title: 'Panel',
  hideInSelectionDialogs: true,
  attributes: {
    label: {
      title: 'Label',
      description: 'The tab/header text shown for this panel.',
    },
    content: { title: 'Content' },
  },
  properties: ['label'],
  initialContent: {
    label: 'Panel',
  },
})
