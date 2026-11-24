import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'

export const SpaceWidget = provideWidgetClass('SpaceWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    size: 'float',
  },
})
