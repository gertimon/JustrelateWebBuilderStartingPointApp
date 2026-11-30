import { SchemaWidgetInstance } from '../SchemaWidgetClass'
import {
  postalAddressJson,
  postalAddressProperties,
} from './postalAddressJsonLd'

export const personProperties = [
  'honorificPrefix',
  'givenName',
  'familyName',
  'email',
  'telephone',
  'jobTitle',
  'organizationName',
  'organizationUrl',
  'locationName',
  'locationDescription',
  ...postalAddressProperties,
]

export const personJson = (data: SchemaWidgetInstance) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    honorificPrefix: data.get('honorificPrefix') || null,
    givenName: data.get('givenName') || null,
    familyName: data.get('familyName') || null,
    name: data.get('name') || null,
    description: data.get('description') || null,
    jobTitle: data.get('jobTitle') || null,
    email: data.get('email') || null,
    telephone: data.get('telephone') || null,
    worksFor: {
      '@type': 'Organization',
      name: data.get('organizationName') || null,
      url: data.get('organizationUrl') || null,
    },
    jobLocation: {
      '@type': 'Place',
      address: postalAddressJson(data),
    },
  }
}
