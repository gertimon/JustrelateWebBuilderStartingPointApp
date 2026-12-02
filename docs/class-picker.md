# Using the ClassPicker for a new attribute

`ClassPicker` (`src/Components/ScrivitoExtensions/ClassPicker/ClassPicker.tsx`) is a generic, reusable editor for any enum-like attribute whose values map to a CSS class — not just colors. It replaces the plain Scrivito dropdown with a grid of swatches, each rendering the attribute's own `cssClass` live, optionally with sample text inside.

Used today for:

- `backgroundColor` on `BoxWidget`/`SectionWidget` (`bg-*` classes from `src/assets/stylesheets/utils/colors.scss`)
- `style` on `HeadlineWidget` (`heading-*` classes from `src/assets/stylesheets/utils/typography.scss`)
- `color` on `CallToActionWidget` (`bg-*` classes from `src/assets/stylesheets/utils/colors.scss`, via `highlightColorPickerItems` in `src/constants.ts`)

## API

```ts
type ClassPickerItem = {
  key: string // stored attribute value
  cssClass: string // applied to the swatch
  title?: string // visible label; defaults to `key`
  description?: string // shown on hover as a native tooltip
  group?: string // clusters items under a heading
  deprecated?: boolean // hidden unless it's the currently selected value
}

type ClassPickerOptions = {
  text?: boolean | string // false: no sample text, true: Lorem ipsum fallback, string: custom sample text
  size?: 'small' | 'medium' | 'large' // swatch height, default 'small'
}
```

## Wiring it up

`ClassPicker` itself doesn't know about Scrivito's `widget`/`obj` — it takes plain `attributeValue`/`readOnly`/`updateAttributeValue` props (the same shape as `AdvancedEnumEditor`), so it's wired up inline at the call site via a `properties` tuple, replacing the attribute's normal editor entirely:

```tsx
properties: [
  [
    'backgroundColor',
    {
      component: ({ widget }: { widget: Widget }) => (
        <ClassPicker
          attributeValue={widget.get('backgroundColor')}
          items={backgroundColorPickerItems}
          readOnly={!canEdit(widget.obj()) || isComparisonActive()}
          updateAttributeValue={(backgroundColor: string) =>
            widget.update({ backgroundColor })
          }
        />
      ),
    },
  ],
],
```

The attribute's own `attributes.<name>` config should keep its `title`/`description` (shown above the picker) but drop `values` — the item list replaces it.

## Adding a new background color

`backgroundColor` colors are defined in two separate places — a new color needs both:

1. **`src/assets/stylesheets/utils/colors.scss`** — add it to the `$background` map, e.g. `'brand-pink': #ff4d8d,`. This alone generates a `--color-brand-pink` CSS variable and a `.bg-brand-pink` class with an automatically picked, readable text color (via `highest-contrast-color`).
2. **`src/constants.ts`** — add the same key to the `backgroundColors` array and give it a human-readable label in `backgroundColorTitles`:

   ```ts
   export const backgroundColors = [
     // ...
     'brand-pink',
   ] as const

   const backgroundColorTitles: Record<
     (typeof backgroundColors)[number],
     string
   > = {
     // ...
     'brand-pink': 'Brand pink',
   }
   ```

That's it — `backgroundColorPickerItems` derives `cssClass: 'bg-brand-pink'` and the title from these two entries automatically, so the new color shows up as a swatch everywhere `backgroundColorPickerItems` is used (currently `BoxWidget`/`SectionWidget`) without touching any `*EditingConfig.tsx` file.

## Contrast for sample text

Swatch sample text defaults to white (`--color-picker-text-color` in `ClassPicker.scss`, for classes with no background, e.g. the headline styles). Any `cssClass` that sets a background should override that variable to a readable foreground color — see how `colors.scss`'s `.bg-#{$name}` rule sets `--color-picker-text-color` to the same `$best-text` value it already computed for regular text contrast (via `highest-contrast-color`). If you add a new picker whose classes paint a background, set this variable the same way, or the sample text may be unreadable.
