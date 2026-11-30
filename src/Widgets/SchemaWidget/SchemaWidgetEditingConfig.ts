import { provideEditingConfig } from 'scrivito'
import { SchemaWidget } from './SchemaWidgetClass'

const postalAddressAttributes = [
  'streetAddress',
  'addressLocality',
  'addressRegion',
  'postOfficeBoxNumber',
  'postalCode',
  'addressCountry',
  'locationUrl',
]

const eventAttributes = [
  'date',
  'endDate',
  'organizerName',
  'url',
  'eventType',
  'eventSubtype',
]

const schemaProperties: Record<string, string[]> = {
  ContactPoint: [
    'areaServed',
    'availableLanguage',
    'contactType',
    'email',
    'hoursAvailable',
    'telephone',
  ],
  Event: [...eventAttributes],
  EventOffline: [
    ...eventAttributes,
    'locationName',
    'locationDescription',
    ...postalAddressAttributes,
  ],
  EventOnline: [...eventAttributes, 'locationUrl'],
  Organization: [
    'url',
    'logo',
    'email',
    'telephone',
    'sameAs',
    ...postalAddressAttributes,
  ],
  LocalBusiness: [
    'url',
    'logo',
    'email',
    'telephone',
    'priceRange',
    'openingHours',
    'sameAs',
    ...postalAddressAttributes,
  ],
  WebSite: ['url', 'searchUrlTemplate'],
  JobPosting: [
    'jobTitle',
    'datePosted',
    'employmentType',
    'employmentTypeOther',
    'organizationName',
    'url',
    'baseSalary',
    'validThrough',
    'locationName',
    'locationDescription',
    ...postalAddressAttributes,
  ],
  Person: [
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
    ...postalAddressAttributes,
  ],
  PostalAddress: [...postalAddressAttributes],
  Product: ['brandName', 'sellerName', 'url'],
  Book: [
    'authorName',
    'organizationName',
    'accessMode',
    'bookFormat',
    'isbn',
    'datePublished',
    'availableLanguage',
    'url',
  ],
  CreativeWork: [
    'authorName',
    'organizationName',
    'report',
    'techArticle',
    'url',
  ],
  Review: [
    'reviewBody',
    'itemName',
    'itemDescription',
    'ratingValue',
    'authorName',
  ],
}

provideEditingConfig(SchemaWidget, {
  title: 'Schema',
  attributes: {
    accessMode: {
      description: 'The mode of access for the resource, e.g. PDF or EPUB',
    },
    addressCountry: {
      description: 'ISO country code, e.g. DE for Germany or AT for Austria',
    },
    areaServed: {
      description:
        'The geographic area served, e.g. Germany or Baden-Württemberg',
    },
    baseSalary: {
      description: 'Monthly salary in euros (number only, no currency symbol)',
    },
    bookFormat: {
      description: 'The format of the book, e.g. Hardcover, Paperback or EBook',
    },
    contactType: {
      description:
        'The type of contact, e.g. admissions, student support or technical support',
    },
    employmentTypeOther: {
      description:
        'Free-text employment type — only fill in when OTHER is selected above',
    },
    eventSubtype: {
      description:
        'Use EducationEvent for courses, workshops or other educational events',
    },
    eventType: {
      description:
        'Place for in-person events, VirtualLocation for online events',
    },
    hoursAvailable: {
      description: 'Availability in plain text, e.g. Mon–Fri 08:00–17:00',
    },
    addressLocality: {
      description: 'City or town, e.g. Heilbronn',
    },
    addressRegion: {
      description: 'State or federal state, e.g. Baden-Württemberg',
    },
    email: {
      description: 'Contact e-mail address',
    },
    familyName: {
      description: 'Last name / surname of the person',
    },
    givenName: {
      description: 'First name of the person',
    },
    honorificPrefix: {
      description: 'Academic title preceding the name, e.g. Prof. Dr. or Dr.',
    },
    jobTitle: {
      description:
        'Role or position of the person, e.g. Professor für Informatik',
    },
    postOfficeBoxNumber: {
      description: 'PO box number if applicable',
    },
    postalCode: {
      description: 'Postal code / ZIP code, e.g. 74074',
    },
    streetAddress: {
      description: 'Street name and house number, e.g. Max-Planck-Straße 39',
    },
    telephone: {
      description: 'Phone number in international format, e.g. +49 7131 504-0',
    },
    locationUrl: {
      description: 'URL of the virtual event, e.g. a Zoom or Teams link',
    },
    openingHours: {
      description: 'Opening hours in plain text, e.g. Mon–Fri 09:00–18:00',
    },
    organizationUrl: {
      description: 'URL of the organization this person works for',
    },
    priceRange: {
      description: 'Typical price range, e.g. €€ or 10–50 EUR',
    },
    ratingValue: {
      description:
        'Rating between 1.0 and 5.0 or as a percentage, e.g. 4.5 or 75%',
    },
    report: {
      description: 'URL to a related report or study',
    },
    sameAs: {
      description:
        'Links to official social media profiles or other official pages',
    },
    searchUrlTemplate: {
      description:
        'URL template for the sitelinks search box, with {search_term_string} as a placeholder, e.g. https://example.com/search?q={search_term_string}',
    },
    techArticle: {
      description: 'URL to a related technical or academic article',
    },
    validThrough: {
      description: 'The date until which the job posting is valid',
    },
  },
  properties: (widget) => {
    const baseAttributes = ['type', 'name', 'description']
    let type = widget.get('type') || ''

    if (type === 'Event' && widget.get('eventType') === 'VirtualLocation') {
      type = 'EventOnline'
    } else if (type === 'Event' && widget.get('eventType') === 'Place') {
      type = 'EventOffline'
    }

    const properties = schemaProperties[type]

    if (!properties) return ['type']

    if (type === 'JobPosting' && widget.get('employmentType') !== 'OTHER') {
      return [
        ...baseAttributes,
        ...properties.filter((item) => item !== 'employmentTypeOther'),
      ]
    }

    return [...baseAttributes, ...properties]
  },
})
