import { urlFor } from 'scrivito'
import { SchemaWidgetInstance } from '../SchemaWidgetClass'
import {
  postalAddressJson,
  postalAddressProperties,
} from './postalAddressJsonLd'

export const organizationProperties = [
  'url',
  'logo',
  'email',
  'telephone',
  'sameAs',
  ...postalAddressProperties,
]

export const organizationJson = (data: SchemaWidgetInstance) => {
  const logo = data.get('logo')

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.get('name') || null,
    description: data.get('description') || null,
    url: data.get('url') || null,
    logo: logo ? urlFor(logo) : null,
    telephone: data.get('telephone') || null,
    email: data.get('email') || null,
    address: postalAddressJson(data),
    sameAs: data.get('sameAs'),
  }
}
