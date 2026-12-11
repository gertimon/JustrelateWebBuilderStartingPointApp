import { ensureString } from 'src/utils/ensureString'
import { isTextToLong } from 'src/utils/validations'
import { OpenGraphPreview } from 'src/Components/ScrivitoExtensions/SocialCardPreviews'
import { SeoGeoChecklist } from 'src/Components/ScrivitoExtensions/SeoGeoChecklist/SeoGeoChecklist'

export const defaultPageEditingConfigAttributes = {
  title: {
    title: 'Title',
    description: 'Limit to 55 characters.',
  },
  description: {
    title: 'Page description',
    description: 'Limit to 175, ideally 150 characters.',
  },
  robotsIndex: {
    title: 'Should this page be indexed?',
    description: 'If not, search engines will ignore this page. Default: Yes',
  },
  ogTitle: {
    title: 'Open Graph title',
    description: 'Add a catchy title for the post.',
  },
  ogDescription: {
    title: 'Open Graph description',
    description:
      'What is this post about and why would someone want to read it? Limit to 300 characters.',
  },
  ogImage: {
    title: 'Open Graph image',
    description: 'Add or replace the image here.',
  },
}

export const defaultPageInitialContent = {
  robotsIndex: true,
  layoutMainBackgroundColor: 'transparent',
} as const

export const defaultPagePropertiesGroups = [
  {
    title: 'Page Settings',
    properties: ['hideInNavigation', 'excludeFromSearch'],
    key: 'page-settings-group',
  },
  {
    title: 'Metadata',
    properties: ['description', 'robotsIndex'],
    key: 'metadata-group',
  },
  {
    title: 'Open Graph',
    properties: [
      {
        key: 'opengraph-preview',
        component: OpenGraphPreview,
        title: 'Open Graph preview',
      },
      'ogImage',
      'ogTitle',
      'ogDescription',
    ],
    key: 'social-cards-group',
  },
  {
    title: 'Ai control',
    key: 'ai-control-group',
    properties: ['translatedByAi', 'createdByAi', 'modifiedByAi'],
  },
  {
    title: 'SEO & GEO checklist',
    properties: [
      {
        key: 'seo-geo-checklist',
        component: SeoGeoChecklist,
        title: 'SEO & GEO checklist',
      },
    ],
    key: 'seo-geo-checklist-group',
  },
] as const

export const defaultPageProperties = ['title'] as const

export const defaultPageValidations = [
  [
    'title',
    (title: unknown) => {
      if (ensureString(title).length === 0) {
        return {
          message: 'The title should be set.',
          severity: 'warning',
        }
      }
    },
  ],
  [
    'description',
    (description: unknown) => {
      return isTextToLong(ensureString(description), 150, 175)
    },
  ],
  [
    'ogDescription',
    (ogDescription: unknown) => {
      return isTextToLong(ensureString(ogDescription), 300)
    },
  ],
] as const
