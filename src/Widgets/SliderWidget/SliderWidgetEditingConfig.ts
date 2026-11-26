import { provideEditingConfig } from 'scrivito'
import { SliderWidget } from './SliderWidgetClass'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

provideEditingConfig(SliderWidget, {
  title: 'Slider',
  description: 'A slideshow that cycles through a list of images.',
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    images: {
      title: 'Images',
      description: 'The images to show in the slider.',
    },
    autoScrollInterval: {
      title: 'Auto scroll interval (seconds)',
      description:
        'Automatically advance to the next image after this many seconds.' +
        ' Leave empty or 0 to disable auto scrolling.',
    },
  },
  properties: ['images', 'autoScrollInterval'],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: defaultWidgetInitialContent({ marginBottom: '1rem' }),
})
