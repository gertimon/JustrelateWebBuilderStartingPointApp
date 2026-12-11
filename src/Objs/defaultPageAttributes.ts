export const defaultPageAttributes = {
  title: 'string',
  body: ['widgetlist', { only: ['SectionWidget'] }],
  // Layout widgets
  // Meta tags
  description: 'string',
  robotsIndex: 'boolean',
  // Open Graph attributes (used by Facebook and Twitter/X)
  ogDescription: 'string',
  ogImage: ['reference', { only: ['Image'] }],
  ogTitle: 'string',
  // The order of the child pages
  childOrder: 'referencelist',
  translatedByAi: 'boolean',
  createdByAi: 'boolean',
  modifiedByAi: 'boolean',
  // attribute to control the visibility of the page in the navigation
  hideInNavigation: 'boolean',
  excludeFromSearch: 'boolean',
} as const
