import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { HeadlineWidget } from './HeadlineWidgetClass'
import {
  ClassPicker,
  ClassPickerItem,
} from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'
import Thumbnail from './thumbnail.svg'
import {
  defaultWidgetEditingConfigAttributes,
  defaultWidgetInitialContent,
  defaultWidgetPropertiesGroups,
} from 'src/Widgets/defaultWidgetEditingConfig'
import { slugify } from '@justrelate/slugify'

const stylePickerItems: ClassPickerItem[] = [
  { key: 'h1', cssClass: 'heading-h1', title: 'Heading 1' },
  { key: 'h2', cssClass: 'heading-h2', title: 'Heading 2' },
  { key: 'h3', cssClass: 'heading-h3', title: 'Heading 3' },
  { key: 'h4', cssClass: 'heading-h4', title: 'Heading 4' },
  { key: 'h5', cssClass: 'heading-h5', title: 'Heading 5' },
  { key: 'h6', cssClass: 'heading-h6', title: 'Heading 6' },
  {
    key: 'display-1',
    cssClass: 'heading-display-1',
    title: 'Display heading 1',
  },
  {
    key: 'display-2',
    cssClass: 'heading-display-2',
    title: 'Display heading 2',
  },
  {
    key: 'display-3',
    cssClass: 'heading-display-3',
    title: 'Display heading 3',
  },
  {
    key: 'display-4',
    cssClass: 'heading-display-4',
    title: 'Display heading 4',
  },
  {
    key: 'display-5',
    cssClass: 'heading-display-5',
    title: 'Display heading 5',
  },
  {
    key: 'display-6',
    cssClass: 'heading-display-6',
    title: 'Display heading 6',
  },
  {
    key: 'label-headline',
    cssClass: 'heading-label-headline',
    title: 'Label heading',
  },
  {
    key: 'label-subtitle',
    cssClass: 'heading-label-subtitle',
    title: 'Label subtitle',
  },
]

provideEditingConfig(HeadlineWidget, {
  title: 'Headline',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultWidgetEditingConfigAttributes,
    style: {
      title: 'Style',
      description: 'Default: Heading 2',
    },
    level: {
      title: 'Heading tag',
      description:
        'May be used for SEO, for generating a table of contents,' +
        ' or for improving accessibility. Default: Derived from Style',
      values: [
        { value: 'h1', title: 'h1' },
        { value: 'h2', title: 'h2' },
        { value: 'h3', title: 'h3' },
        { value: 'h4', title: 'h4' },
        { value: 'h5', title: 'h5' },
        { value: 'h6', title: 'h6' },
        { value: 'div', title: 'No semantic tag' },
      ],
    },
    alignment: {
      title: 'Alignment',
      description: 'Default: Left',
      values: [
        { value: 'left', title: 'Left' },
        { value: 'center', title: 'Center' },
        { value: 'right', title: 'Right' },
      ],
    },
    uppercase: { title: 'Uppercase?', description: 'Default: No' },
    anchor: {
      title: 'Anchor',
      description: '',
    },
  },
  properties: [
    'level',
    'anchor',
    [
      'style',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ClassPicker
            attributeValue={widget.get('style')}
            items={stylePickerItems}
            options={{ text: 'Lorem', size: 'medium' }}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            updateAttributeValue={(style: string) => widget.update({ style })}
          />
        ),
      },
    ],
    'alignment',
    'uppercase',
  ],
  propertiesGroups: defaultWidgetPropertiesGroups,
  initialContent: {
    ...defaultWidgetInitialContent({}),
    alignment: 'left',
    headline: 'Headline',
    style: 'h2',
  },
  validations: [
    [
      'headline',

      (headline) => {
        if (!headline) {
          return { message: 'The headline must be set.', severity: 'error' }
        }
      },
    ],
    [
      'anchor',
      (anchor) => {
        if (typeof anchor !== 'string' || !anchor) return

        return {
          message: `used anchor is #${slugify(anchor)}`,
          severity: 'info',
        }
      },
    ],
  ],
})
