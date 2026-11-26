import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

export const ColumnContainerWidget = provideWidgetClass(
  'ColumnContainerWidget',
  {
    attributes: {
      ...defaultWidgetAttributes,
      alignment: ['enum', { values: ['start', 'center', 'end', 'stretch'] }],
      columns: ['widgetlist', { only: 'ColumnWidget' }],
    },
    extractTextAttributes: ['columns'],
  },
)

export type ColumnContainerWidgetInstance = InstanceType<
  typeof ColumnContainerWidget
>

export function isColumnContainerWidgetInstance(
  item: unknown,
): item is ColumnContainerWidgetInstance {
  return item instanceof ColumnContainerWidget
}
