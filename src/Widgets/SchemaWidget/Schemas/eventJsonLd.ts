import { SchemaWidgetInstance } from '../SchemaWidgetClass'
import { postalAddressJson } from './postalAddressJsonLd'

export const eventProperties = [
  'date',
  'endDate',
  'organizerName',
  'url',
  'eventType',
  'eventSubtype',
]

export const eventJson = (data: SchemaWidgetInstance) => {
  const start = data.get('date')
  const end = data.get('endDate')
  const eventType = data.get('eventType')
  const isVirtual = eventType === 'VirtualLocation'
  const schemaType = data.get('eventSubtype') || 'Event'

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: data.get('name') || null,
    description: data.get('description') || null,
    startDate: start?.toISOString(),
    endDate: end?.toISOString(),
    organizer: {
      '@type': 'Organization',
      name: data.get('organizerName') || null,
      url: data.get('url') || null,
    },
    eventAttendanceMode: `https://schema.org/${
      isVirtual ? 'Online' : 'Offline'
    }EventAttendanceMode`,
    location: {
      '@type': isVirtual ? 'VirtualLocation' : 'Place',
      ...(isVirtual
        ? {
            url: data.get('locationUrl'),
          }
        : {
            address: postalAddressJson(data),
          }),
    },
  }

  return eventJsonLd
}
