import { provideEditingConfig } from 'scrivito'
import { SpaceWidget } from './SpaceWidgetClass'
import Thumbnail from './thumbnail.svg'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(SpaceWidget, {
  title: 'Space',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    size: {
      title: 'Choose size',
      description: 'Height of the space in rem. Default: 5',
    },
  },
  properties: ['size'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    size: 5,
  },
})
