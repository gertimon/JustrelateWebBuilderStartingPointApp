import { urlFor } from 'scrivito'
import { SchemaWidgetInstance } from '../SchemaWidgetClass'
import {
  postalAddressJson,
  postalAddressProperties,
} from './postalAddressJsonLd'

export const localBusinessProperties = [
  'url',
  'logo',
  'email',
  'telephone',
  'priceRange',
  'openingHours',
  'sameAs',
  ...postalAddressProperties,
]

export const localBusinessJson = (data: SchemaWidgetInstance) => {
  const logo = data.get('logo')

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.get('name') || null,
    description: data.get('description') || null,
    url: data.get('url') || null,
    image: logo ? urlFor(logo) : null,
    telephone: data.get('telephone') || null,
    email: data.get('email') || null,
    priceRange: data.get('priceRange') || null,
    openingHours: data.get('openingHours') || null,
    address: postalAddressJson(data),
    sameAs: data.get('sameAs'),
  }
}
