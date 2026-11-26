import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const SpaceWidget = provideWidgetClass('SpaceWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    size: 'float',
  },
})
