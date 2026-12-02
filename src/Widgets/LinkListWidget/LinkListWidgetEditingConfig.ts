import { provideEditingConfig } from 'scrivito'
import { LinkListWidget } from './LinkListWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(LinkListWidget, {
  title: 'Link list',
  description: 'A list of links, rendered as a bullet or numbered list.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    links: {
      title: 'Links',
      description: 'The links to show in the list.',
    },
    listType: {
      title: 'List type',
      values: [
        { value: 'ul', title: 'Bullet list' },
        { value: 'ol', title: 'Numbered list' },
      ],
    },
  },
  properties: ['links', 'listType'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({ marginBottom: '1rem' }),
    listType: 'ul',
  },
})
