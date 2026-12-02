import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const HorizontalLineWidget = provideWidgetClass('HorizontalLineWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    thickness: 'string',
    showLogo: 'boolean',
    logo: ['reference', { only: 'Image' }],
  },
})

export type HorizontalLineWidgetInstance = InstanceType<
  typeof HorizontalLineWidget
>
