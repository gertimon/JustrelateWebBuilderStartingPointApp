import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const contactPointProperties = [
  'areaServed',
  'availableLanguage',
  'contactType',
  'email',
  'hoursAvailable',
  'telephone',
]

export const contactPointJson = (data: SchemaWidgetInstance) => {
  const contactPointJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPoint',
    name: data.get('name') || null,
    description: data.get('description') || null,
    areaServed: data.get('areaServed') || null,
    availableLanguage: data.get('availableLanguage') || null,
    contactType: data.get('contactType') || null,
    email: data.get('email') || null,
    hoursAvailable: data.get('hoursAvailable') || null,
    telephone: data.get('telephone') || null,
  }

  return contactPointJsonLd
}
