# Adding a new Schema type to the Schema Widget

The Schema widget (`src/Widgets/SchemaWidget`) renders invisible `<script type="application/ld+json">` structured data for SEO rich results. Each supported [schema.org](https://schema.org/) type (`Person`, `Event`, `Product`, ...) has its own file under `Schemas/`, which is the single source of truth for that type — the `type` enum on the widget and the properties shown per type in the editor are both derived from it. Adding a type that only needs existing attributes means touching two places; adding a new attribute is the rare extra step.

## 1. Create `Schemas/myNewTypeJsonLd.ts`

Export two things: a `json` function with the signature `(data: SchemaWidgetInstance, page?: Obj | null) => object` that returns the JSON-LD object (including `@context`/`@type`), and a `properties` array listing which widget attributes an editor needs for this type:

```ts
import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const myNewTypeProperties = ['myNewAttribute', 'url']

export const myNewTypeJson = (data: SchemaWidgetInstance) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'MyNewType',
    name: data.get('name'),
    myNewAttribute: data.get('myNewAttribute'),
    url: data.get('url'),
  }
}
```

Notes:

- `name`, `description`, and `type` itself don't belong in `properties` — `SchemaWidgetEditingConfig.ts` adds those automatically for every type.
- The `page` parameter (the current `Obj`, from `currentPage()`) is passed to every `json` function but only needed if the schema should derive something from the page itself; omit it if unused, like most existing schemas do.
- Don't worry about omitting empty fields — `Schemas/index.ts` runs every `json` result through `removeEmpty`, which strips `null`/`undefined`/`''` values (and empty arrays/objects) recursively.
- Reuse a shared attribute group where it fits, e.g. spread `postalAddressProperties` from `postalAddressJsonLd.ts` into your `properties` array the same way `organizationJsonLd.ts`/`personJsonLd.ts`/`jobPostingJsonLd.ts` do, and call `postalAddressJson(data)` for the nested address object. For other nested schema.org types (e.g. a `Person`'s `worksFor`), just inline the nested object — see `personJsonLd.ts`.

## 2. Register it in `Schemas/index.ts`

Import `json` and `properties` and add them to the `schemas` map, keyed by the exact `@type` string used in step 1:

```ts
import { myNewTypeJson, myNewTypeProperties } from './myNewTypeJsonLd'
// ...
const schemas = {
  // ...
  MyNewType: { json: myNewTypeJson, properties: myNewTypeProperties },
}
```

That's it for a type that only uses attributes that already exist on the widget — `schemaTypes` (the `type` enum, consumed by `SchemaWidgetClass.ts`) and `schemaProperties` (consumed by `SchemaWidgetEditingConfig.ts`) are both derived from this map, so the new type is immediately selectable and shows the right fields without touching either of those files.

## 3. Add a new attribute (only if needed)

If the type needs an attribute no existing type has, add it to `SchemaWidgetClass.ts`'s `attributes` object — this file is the flat pool every schema's `properties` draws from:

```ts
myNewAttribute: 'string',
```

Reuse an existing attribute instead of adding a near-duplicate wherever the meaning matches (e.g. use `url`/`name`/`description` rather than a type-specific variant). If the attribute's purpose isn't obvious from its name, add a `description` for it in the `attributes` object in `SchemaWidgetEditingConfig.ts` — that's what shows as help text in the editing dialog.

## 4. Widget-state-dependent fields (rare)

A few types need their property list to depend on another attribute's value rather than just the type — e.g. `Event` shows different location fields depending on `eventType`, and `JobPosting` hides `employmentTypeOther` unless `employmentType` is `OTHER`. That logic lives in the `properties()` function in `SchemaWidgetEditingConfig.ts`, layered on top of the base list from `schemaProperties[type]`. Only add a branch there if your type has this kind of dependency; most types don't need one.

## 5. Repeating sub-items (rare)

A flat attribute doesn't fit a type that needs a variable-length list of structured items, e.g. `FAQPage`'s questions/answers. For that, add a `widgetlist` attribute instead of a scalar one, restricted with `onlyInside` to a small dedicated widget that holds just that item's fields — see `faqItems: ['widgetlist', { only: 'FaqItemWidget' }]` in `SchemaWidgetClass.ts` and `src/Widgets/FaqItemWidget/` (which has a `*WidgetClass.ts` and `*WidgetEditingConfig.ts` but no component, since it's never rendered visibly). In the `json` function, map over `data.get('faqItems')` and call `.get(...)` on each item — see `faqJsonLd.ts`.

## Validation

All validations live in `schemaWidgetValidations.ts` and are passed as-is to `SchemaWidgetEditingConfig.ts`'s `validations` array. Each entry is a `[attributeName, callback]` pair; the callback receives the attribute's current value plus `{ widget }`, so it can also look at other attributes (e.g. the type, or another date) and must return `null` (valid) or `{ message, severity }` with `severity` one of `'error' | 'warning' | 'info'`.

- `email`/`telephone` are validated on every type that uses them, via `isValidEmail`/`isValidPhoneNumber` from `src/utils/validations.ts`. Reuse the same two functions if a new type needs to validate another attribute that's conceptually an e-mail address or phone number.
- Most other checks are "this attribute is required/recommended for type X", built with the `requiredFor(type, message, severity)` helper in the same file — it returns `null` for every other type, and flags a falsy value for the matching type. Use it for a new type's required or recommended fields, e.g. `['myNewAttribute', requiredFor('MyNewType', 'MyNewType needs myNewAttribute.')]` (defaults to `'error'`; pass `'warning'` or `'info'` as the third argument for a softer recommendation).
- Checks that compare two attributes (like `Event`'s `end` having to be after `start`) can't use `requiredFor` — write the callback by hand, reading the other attribute off `widget.get(...)`. See the `end` entry for the pattern.
- `requiredFor` does a plain truthiness check, so it's wrong for an attribute where an empty-but-truthy value is valid-looking (e.g. an empty array `[]` is truthy) — see the `faqItems` entry for a widgetlist-based type, which checks `.length` by hand instead of using `requiredFor`.

After adding a validation, add the attribute name to `VALIDATED_ATTRIBUTES` in `SchemaWidgetComponent.tsx` — that list drives the color (info/warning/danger) of the in-place-editing debug panel via `alertClassFor`, and is separate from the `validations` array itself.

## Testing it

In in-place editing mode, the widget shows the generated JSON with buttons to toggle it open/closed, copy it to the clipboard, and open [Google's Rich Results Test](https://developers.google.com/search/docs/appearance/structured-data) to validate it — paste the copied JSON-LD there (wrapped in a `<script type="application/ld+json">` tag, or use the "Code snippet" tab) to check it's recognized correctly.
