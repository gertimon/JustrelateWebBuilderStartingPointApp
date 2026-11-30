# Adding a new Schema type to the Schema Widget

The Schema widget (`src/Widgets/SchemaWidget`) renders invisible `<script type="application/ld+json">` structured data for SEO rich results. Each supported [schema.org](https://schema.org/) type (`Person`, `Event`, `Product`, ...) has its own small file under `Schemas/` that turns the widget's attributes into a JSON-LD object. Adding a new type touches four places.

## 1. Add attributes (if needed) to `SchemaWidgetClass.ts`

`SchemaWidgetClass.ts` defines every attribute used by any schema type, as a flat list — types share attributes where it makes sense (e.g. `name`, `description`, the `postalAddress*` attributes). Add the type to the `type` enum's `values`, and add any attribute it needs that doesn't already exist:

```ts
type: ['enum', { values: [..., 'MyNewType'] }],
...
myNewAttribute: 'string',
```

Reuse an existing attribute instead of adding a near-duplicate wherever the meaning matches (e.g. use `url`/`name`/`description` rather than a type-specific variant).

## 2. Create `Schemas/myNewTypeJsonLd.ts`

Export a function with the signature `(data: SchemaWidgetInstance, page?: Obj | null) => object` that returns the JSON-LD object, including `@context`/`@type`:

```ts
import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const myNewTypeJson = (data: SchemaWidgetInstance) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'MyNewType',
    name: data.get('name'),
    myNewAttribute: data.get('myNewAttribute'),
  }
}
```

Notes:

- The `page` parameter (the current `Obj`, from `currentPage()`) is passed to every schema function but only needed if the schema should derive something from the page itself; omit it if unused, like most existing schemas do.
- Don't worry about omitting empty fields — `Schemas/index.ts` runs every result through `removeEmpty`, which strips `null`/`undefined`/`''` values (and empty arrays/objects) recursively.
- For nested schema.org types (e.g. a `Person`'s `worksFor` or an `Event`'s `location`), either inline the nested object (see `personJsonLd.ts`) or reuse another schema's function directly (see how `eventJsonLd.ts` and `personJsonLd.ts` both call `postalAddressJson` from `postalAddressJsonLd.ts`).

## 3. Register it in `Schemas/index.ts`

Import the function and add it to the `schemas` map, keyed by the exact `@type` string used in step 2:

```ts
import { myNewTypeJson } from './myNewTypeJsonLd'
// ...
const schemas = {
  // ...
  MyNewType: myNewTypeJson,
}
```

## 4. Add properties to `SchemaWidgetEditingConfig.ts`

Add an entry to the `schemaProperties` map listing which attributes editors should see for this type, in the order they should appear (`type`, `name`, and `description` are added automatically for every type, so leave those out):

```ts
const schemaProperties: Record<string, string[]> = {
  // ...
  MyNewType: ['myNewAttribute', 'url'],
}
```

Reuse the shared attribute groups (`postalAddressAttributes`, `eventAttributes`) by spreading them in, the same way `Organization`/`LocalBusiness`/`JobPosting` do. If an attribute's purpose isn't obvious from its name, add a `description` for it in the `attributes` object further up in the same file — that's what shows as help text in the editing dialog.

## Testing it

In in-place editing mode, the widget shows the generated JSON with buttons to toggle it open/closed, copy it to the clipboard, and open [Google's Rich Results Test](https://developers.google.com/search/docs/appearance/structured-data) to validate it — paste the copied JSON-LD there (wrapped in a `<script type="application/ld+json">` tag, or use the "Code snippet" tab) to check it's recognized correctly.
