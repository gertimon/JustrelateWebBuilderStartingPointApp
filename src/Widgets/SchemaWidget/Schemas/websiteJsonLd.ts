import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const websiteProperties = ['url', 'searchUrlTemplate']

export const websiteJson = (data: SchemaWidgetInstance) => {
  const searchUrlTemplate = data.get('searchUrlTemplate')

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: data.get('name') || null,
    description: data.get('description') || null,
    url: data.get('url') || null,
    potentialAction: searchUrlTemplate
      ? {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: searchUrlTemplate,
          },
          'query-input': 'required name=search_term_string',
        }
      : null,
  }
}
