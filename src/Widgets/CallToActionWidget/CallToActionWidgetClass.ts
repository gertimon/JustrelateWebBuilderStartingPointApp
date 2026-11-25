import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from '../defaultWidgetAttributes'
import { highlightColors } from '../../constants'

export const CallToActionWidget = provideWidgetClass('CallToActionWidget', {
  attributes: {
    ...defaultWidgetAttributes,
    alignment: ['enum', { values: ['left', 'center', 'right'] }],
    color: ['enum', { values: highlightColors }],
    size: ['enum', { values: ['small', 'medium', 'large'] }],
    destination: 'link',
    fullWidth: 'boolean',
  },
})

export type CallToActionWidgetInstance = InstanceType<typeof CallToActionWidget>
