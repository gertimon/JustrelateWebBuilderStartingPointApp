import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const postalAddressProperties = [
  'streetAddress',
  'addressLocality',
  'addressRegion',
  'postOfficeBoxNumber',
  'postalCode',
  'addressCountry',
  'locationUrl',
]

const stripTags = (str: string | null | undefined) => {
  if (!str) return null
  return str.replace(/<\/?[^>]+(>|$)/g, '')
}

export const postalAddressJson = (data: SchemaWidgetInstance) => {
  const isPostalAddress = data.get('type') === 'PostalAddress'

  const postAddressJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'PostalAddress',
    name: isPostalAddress
      ? data.get('name')
      : stripTags(data.get('locationName')) || null,
    description: isPostalAddress
      ? data.get('description')
      : data.get('locationDescription') || null,
    streetAddress: data.get('streetAddress') || null,
    addressLocality: data.get('addressLocality') || null,
    addressRegion: data.get('addressRegion') || null,
    postOfficeBoxNumber: data.get('postOfficeBoxNumber') || null,
    postalCode: data.get('postalCode') || null,
    addressCountry: data.get('addressCountry') || null,
    url: data.get('locationUrl') || null,
  }

  return postAddressJsonLd
}
