# Using the JsonEditor for a free-form or structured attribute

`JsonEditor` (`src/Components/ScrivitoExtensions/JsonEditor/JsonEditor.tsx`) is a generic, reusable Scrivito properties-panel editor for a `string` attribute that actually stores JSON. It renders a structured form over the parsed value — editors see individual labeled fields/items, never raw JSON syntax — and persists every change back onto the attribute as a JSON string via `widget.update()`.

It supports the full range from a small, locked-down set of fixed fields (e.g. one text field per color) up to a fully open, arbitrarily nested tree (objects containing arrays containing objects, …) with fields/items added and removed at any depth.

Used today for:

- `legend` on `OpenStreetMapWidget` — one fixed text field per highlight color (`src/Widgets/OpenStreetMapWidget/OpenStreetMapWidgetEditingConfig.tsx`)

## API

```ts
JsonEditor({
  widget,       // the Scrivito Widget whose attribute is being edited
  attribute,    // name of the string attribute the JSON is stored on
  baseConfig,   // JsonValue used (a) as the fallback when the attribute is empty/invalid,
                // and (b) to determine which top-level keys are "protected" (see below)
  options?: JsonEditorOptions,
})

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }

type JsonEditorOptions = {
  allowAddingFields?: boolean // add new object fields / array items anywhere in the tree. Default: false.
  allowRemovingFields?: boolean // remove fields/items. Default: false.
  keyLabels?: Record<string, string> // display label per top-level object key; falls back to the raw key.
  valuePlaceholder?: string // placeholder shown in empty string-value inputs.
  allowedValueTypes?: JsonValueType[] // value types selectable when adding a new field/item. Default: all.
}
```

`jsonTreeMutations.ts` holds the underlying pure, Scrivito-independent tree operations (`getAtPath`, `setAtPath`, `removeAtPath`, `addObjectField`, `addArrayItem`, …) if you need to manipulate the same `JsonValue` shape elsewhere.

## Wiring it up

Like `SpacingEditor`, `JsonEditor` takes the Scrivito `widget` directly (not the generic `attributeValue`/`readOnly`/`updateAttributeValue` shape) and is wired up via a `properties` tuple, replacing the attribute's normal string editor entirely. The `legend` example — one fixed field per highlight color, labeled via the existing color titles, with no ad-hoc fields allowed:

```tsx
properties: [
  [
    'legend',
    {
      component: ({ widget }: { widget: Widget }) => (
        <JsonEditor
          widget={widget}
          attribute="legend"
          baseConfig={Object.fromEntries(highlightColors.map((color) => [color, '']))}
          options={{
            keyLabels: highlightColorTitles,
            allowAddingFields: false,
            allowRemovingFields: false,
          }}
        />
      ),
    },
  ],
],
```

Because this `properties` array is defined directly in `OpenStreetMapWidgetEditingConfig.tsx` rather than shared across widget classes (unlike `defaultWidgetPropertiesGroups`, see CLAUDE.md), baking `baseConfig`/`options` into the `component` closure here is safe — the caching-by-key gotcha only bites when the same `propertiesGroups`/`properties` array is reused by reference across multiple widget classes.

## Base config & protected keys

`baseConfig`'s top-level keys are never removable, even with `allowRemovingFields: true` — they define the "shape" of the attribute that the rest of the app relies on (e.g. `MapLegend.tsx` always looks up one entry per `highlightColors` key). `allowAddingFields`/`allowRemovingFields` only affect additional, ad-hoc keys/items beyond that base shape (or any nested object/array value, where there is no base shape to protect).

When the stored string is empty, missing, or fails to parse as JSON, the editor falls back to `baseConfig` (and logs a `console.warn` for the parse-failure case) instead of showing an empty/broken editor.

For an already-saved value, `baseConfig` also backfills any top-level key that's missing from it, so adding a new key to `baseConfig` (e.g. a new entry in `highlightColors`) makes it show up for widgets that were saved before that key existed, instead of silently disappearing until the field is next written. The reverse isn't automatic: removing a key from `baseConfig` doesn't delete it from values that already have it — it just stops being protected, so it lingers as an ordinary (and, depending on `allowRemovingFields`, possibly removable) field until something explicitly rewrites the attribute. This is deliberate — an editor shouldn't lose data just because the app's config shape changed.

## Opening it up for a fully free-form JSON tree

For a use case that actually needs arbitrary nesting (unlike the locked-down `legend` example), set `allowAddingFields`/`allowRemovingFields: true` and give `baseConfig` whatever starting shape makes sense (even `{}`). Editors can then add fields/items of any type (string, number, boolean, object, array, null) at any depth via the "+ Add field"/"+ Add item" controls, and remove any non-protected one.
