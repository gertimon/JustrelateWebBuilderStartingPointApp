import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import {
  ColumnContainerWidget,
  ColumnContainerWidgetInstance,
} from './ColumnContainerWidgetClass'
import { ColumnsEditor } from './ColumnsEditor'
import { ColumnWidget } from 'src/Widgets/ColumnWidget/ColumnWidgetClass'
import { AdvancedEnumEditor } from 'src/Components/ScrivitoExtensions/AdvancedEnumEditor'
import startSvg from './alignment-start.svg'
import centerSvg from './alignment-center.svg'
import endSvg from './alignment-end.svg'
import stretchSvg from './alignment-stretch.svg'
import Thumbnail from './thumbnail.svg'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

const columnsPerRowDescription =
  "Number of equal-width columns per row. 'keep' uses the next larger breakpoint's setting."

provideEditingConfig(ColumnContainerWidget, {
  title: 'Columns',
  description: 'Arranges content side by side in up to 6 columns.',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    alignment: {
      title: 'Alignment',
      description: 'Default: Top',
    },
    columns: {
      title: 'Layout (desktop)',
    },
    columnsTablet: {
      title: 'Columns on tablet',
      description: columnsPerRowDescription,
    },
    columnsMobile: {
      title: 'Columns on mobile',
      description: columnsPerRowDescription,
    },
  },
  properties: [
    [
      'columns',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ColumnsEditor widget={widget as ColumnContainerWidgetInstance} />
        ),
      },
    ],
    [
      'alignment',
      {
        component: ({ widget }: { widget: Widget }) => (
          <AdvancedEnumEditor
            attributeValue={widget.get('alignment')}
            options={[
              {
                value: 'start',
                title: 'Top',
                icon: startSvg,
              },
              {
                value: 'center',
                title: 'Center',
                icon: centerSvg,
              },
              {
                value: 'end',
                title: 'Bottom',
                icon: endSvg,
              },
              {
                value: 'stretch',
                title: 'Stretch',
                description:
                  'Stretch only works with one box widget inside a column.',
                icon: stretchSvg,
              },
            ]}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            updateAttributeValue={(value: string) =>
              widget.update({ alignment: value })
            }
          />
        ),
      },
    ],
  ],
  propertiesGroups: [
    {
      title: 'Responsive',
      key: 'responsive-group',
      properties: ['columnsTablet', 'columnsMobile'],
    },
    ...defaultWidgetPropertiesGroups,
  ],
  initialContent: {
    ...defaultWidgetInitialContent({ marginBottom: '' }),
    columns: [
      new ColumnWidget({ colSize: 4 }),
      new ColumnWidget({ colSize: 4 }),
      new ColumnWidget({ colSize: 4 }),
    ],
    alignment: 'start',
    columnsTablet: '2',
    columnsMobile: '1',
  },
})
