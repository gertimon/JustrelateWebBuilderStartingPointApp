import { Obj } from 'scrivito'
import { SchemaWidgetInstance } from '../SchemaWidgetClass'
import { bookJson, bookProperties } from './bookJsonLd'
import { contactPointJson, contactPointProperties } from './contactPointJsonLd'
import { creativeWorkJson, creativeWorkProperties } from './creativeWorkJsonLd'
import { eventJson, eventProperties } from './eventJsonLd'
import { faqJson, faqProperties } from './faqJsonLd'
import { jobPostingJson, jobPostingProperties } from './jobPostingJsonLd'
import {
  localBusinessJson,
  localBusinessProperties,
} from './localBusinessJsonLd'
import { organizationJson, organizationProperties } from './organizationJsonLd'
import { personJson, personProperties } from './personJsonLd'
import {
  postalAddressJson,
  postalAddressProperties,
} from './postalAddressJsonLd'
import { productJson, productProperties } from './productJsonLd'
import { reviewJson, reviewProperties } from './reviewJsonLd'
import { websiteJson, websiteProperties } from './websiteJsonLd'

function removeEmpty(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    const filtered = obj
      .map(removeEmpty)
      .filter((v) => v !== null && v !== undefined && v !== '')
    return filtered.length ? filtered : undefined
  }
  if (obj !== null && typeof obj === 'object') {
    const cleaned = Object.fromEntries(
      Object.entries(obj as Record<string, unknown>)
        .map(([k, v]) => [k, removeEmpty(v)])
        .filter(([, v]) => v !== null && v !== undefined && v !== ''),
    )
    return Object.keys(cleaned).length ? cleaned : undefined
  }
  return obj
}

// Each schema.org type lives in its own file as { json, properties }: `json`
// builds the JSON-LD, `properties` lists the widget attributes an editor
// needs for it. Adding a new type only requires one such file plus an entry
// here — the enum values and the editor's property list are derived below.
const schemas: {
  [key: string]: {
    json: (schema: SchemaWidgetInstance, page: Obj | null) => object
    properties: string[]
  }
} = {
  Book: { json: bookJson, properties: bookProperties },
  ContactPoint: { json: contactPointJson, properties: contactPointProperties },
  CreativeWork: {
    json: creativeWorkJson,
    properties: creativeWorkProperties,
  },
  Event: { json: eventJson, properties: eventProperties },
  FAQPage: { json: faqJson, properties: faqProperties },
  JobPosting: { json: jobPostingJson, properties: jobPostingProperties },
  LocalBusiness: {
    json: localBusinessJson,
    properties: localBusinessProperties,
  },
  Organization: { json: organizationJson, properties: organizationProperties },
  Person: { json: personJson, properties: personProperties },
  PostalAddress: {
    json: postalAddressJson,
    properties: postalAddressProperties,
  },
  Product: { json: productJson, properties: productProperties },
  Review: { json: reviewJson, properties: reviewProperties },
  WebSite: { json: websiteJson, properties: websiteProperties },
}

export const schemaTypes = Object.keys(schemas)

export const schemaProperties: { [key: string]: string[] } = Object.fromEntries(
  Object.entries(schemas).map(([type, { properties }]) => [type, properties]),
)

export const jsonLd: {
  [key: string]: (schema: SchemaWidgetInstance, page: Obj | null) => object
} = Object.fromEntries(
  Object.entries(schemas).map(([type, { json }]) => [
    type,
    (schema: SchemaWidgetInstance, page: Obj | null) =>
      removeEmpty(json(schema, page)) as object,
  ]),
)
