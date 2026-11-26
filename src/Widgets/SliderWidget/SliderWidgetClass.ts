import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'

export const SliderWidget = provideWidgetClass('SliderWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    images: ['referencelist', { only: 'Image' }],
    autoScrollInterval: 'integer',
  },
})

export type SliderWidgetInstance = InstanceType<typeof SliderWidget>
