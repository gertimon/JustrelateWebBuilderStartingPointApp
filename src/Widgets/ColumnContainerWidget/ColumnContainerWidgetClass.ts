import { provideWidgetClass } from 'scrivito'
import { defaultWidgetAttributes } from 'src/Widgets/defaultWidgetAttributes'

const columnsPerRowValues = ['keep', '4', '3', '2', '1']

export const ColumnContainerWidget = provideWidgetClass(
  'ColumnContainerWidget',
  {
    attributes: {
      ...defaultWidgetAttributes,
      alignment: ['enum', { values: ['start', 'center', 'end', 'stretch'] }],
      columns: ['widgetlist', { only: 'ColumnWidget' }],

      columnsTablet: ['enum', { values: columnsPerRowValues }],
      columnsMobile: ['enum', { values: columnsPerRowValues }],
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
