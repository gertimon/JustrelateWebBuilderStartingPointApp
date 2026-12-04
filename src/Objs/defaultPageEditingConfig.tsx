import { ensureString } from 'src/utils/ensureString'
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
      if (ensureString(description).length > 175) {
        return {
          message: 'The page description should not exceed 175 characters.',
          severity: 'warning',
        }
      }
    },
  ],
  [
    'ogDescription',

    (ogDescription: unknown) => {
      if (ensureString(ogDescription).length > 300) {
        return {
          message:
            'The Open Graph description should not exceed 300 characters.',
          severity: 'warning',
        }
      }
    },
  ],
] as const
