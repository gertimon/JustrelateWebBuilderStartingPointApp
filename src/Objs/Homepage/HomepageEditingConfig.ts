import { provideEditingConfig } from 'scrivito'
import { Homepage } from './HomepageObjClass'
import {
  defaultPageEditingConfigAttributes,
  defaultPageInitialContent,
  defaultPageProperties,
  defaultPagePropertiesGroups,
  defaultPageValidations,
} from '../defaultPageEditingConfig'
import { SectionWidget } from '../../Widgets/SectionWidget/SectionWidgetClass'
import { HeadlineWidget } from '../../Widgets/HeadlineWidget/HeadlineWidgetClass'
import { TextWidget } from '../../Widgets/TextWidget/TextWidgetClass'

provideEditingConfig(Homepage, {
  title: 'Homepage',
  attributes: {
    ...defaultPageEditingConfigAttributes,
    contentDescription: {
      options: { multiLine: true },
      title: 'Description',
    },
    contentThumbnail: {
      title: 'Thumbnail',
    },
    contentTitle: {
      title: 'Site name',
    },
    baseUrl: {
      title: 'Base URL',
      description:
        'Under which URL is this site reachable? E.g. "https://www.tynacoon.com/en"',
    },
  },
  propertiesGroups: () => [
    ...defaultPagePropertiesGroups,
    {
      title: 'Site settings',
      properties: ['contentTitle'],
      key: 'site-settings-group',
    },
    {
      title: 'Template',
      properties: ['contentDescription', 'contentThumbnail'],
      key: 'template-group',
    },
  ],
  properties: [...defaultPageProperties],
  initialContent: {
    ...defaultPageInitialContent,
    body: [
      new SectionWidget({
        backgroundColor: 'primary',
        content: [new HeadlineWidget(), new TextWidget()],
      }),
    ],
    contentFormat: 'portal-app:6',
    layoutShowHeader: true,
  },
  validations: [
    ...defaultPageValidations,
    [
      '_language',
      (language: string | null, { obj }) => {
        if (!language) {
          return {
            message: 'The language must be set.',
            severity: 'error',
          }
        }

        const duplicates = obj
          .versionsOnAllSites()
          .filter((version) => version.language() === language).length

        if (duplicates > 1) {
          return {
            message: `Multiple homepages exist for language “${language}”. Only one is allowed. Please pick a different language.`,
            severity: 'error',
          }
        }
      },
    ],
  ],
})
