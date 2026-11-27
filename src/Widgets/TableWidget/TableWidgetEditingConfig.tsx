import { provideEditingConfig, Widget } from 'scrivito'
import { TableWidget } from './TableWidgetClass'
import { TableStructureEditor } from './TableStructureEditor'
import Thumbnail from './thumbnail.svg'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'

const INITIAL_TABLE_HTML =
  '<table class="table"><tbody><tr><td></td><td></td></tr><tr><td></td><td></td></tr></tbody></table>'

provideEditingConfig(TableWidget, {
  title: 'Table',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    content: {
      title: 'Content',
      options: {
        allowedTags: [
          'table',
          'thead',
          'tbody',
          'tr',
          'th',
          'td',
          'p',
          'br',
          'b',
          'strong',
          'i',
          'em',
          'a',
          'ul',
          'ol',
          'li',
        ],
        toolbar: ['bold', 'italic', 'link', 'bulletList', 'orderedList'],
      },
    },
    firstRowHeader: {
      title: 'First row as header',
    },
    firstColumnHeader: {
      title: 'First column as header',
    },
  },
  properties: [
    [
      'content',
      {
        component: ({ widget }: { widget: Widget }) => (
          <TableStructureEditor widget={widget} />
        ),
      },
    ],
  ],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    content: INITIAL_TABLE_HTML,
    firstRowHeader: false,
    firstColumnHeader: false,
  },
})
