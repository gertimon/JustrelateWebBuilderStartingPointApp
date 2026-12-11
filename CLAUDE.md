# CLAUDE.md

Project-specific guidance for AI assistants working in this repo. See [readme.mdown](readme.mdown) for a feature overview and setup instructions.

## Testing

When writing or changing tests, read [docs/testing.md](docs/testing.md) first — it covers Vitest/React Testing Library conventions and Scrivito-specific test gotchas in this repo (mocking limitations of the in-memory tenant, `connect()`/`load()` interactions, fake timers, etc.).

## Scrivito components

### Wrap in `connect()` when reading attributes off a referenced Obj

A component registered via `provideComponent` only re-renders automatically for the Obj/Widget it was given directly. If it also calls `.get()` on something reached through a `reference`/`referencelist`/`link` attribute (e.g. `widget.get('image').get('alternativeText')`, or `link.title()`/`link.url()`), that referenced content may not be loaded yet — without `connect()`, the component doesn't subscribe to that load and silently renders stale/empty data until something unrelated happens to trigger a re-render. This "works" in a lot of manual testing by accident, because the data is often already cached.

Wrap the component (or just the inner part that touches the referenced content) with `connect()`:

```ts
provideComponent(
  ImageWidget,
  connect(({ widget }) => {
    const alt = alternativeTextForObj(widget.get('image')) // reads the referenced Image's own attribute
    ...
  }),
)
```

No `connect()` is needed when the component only reads its own attributes, or passes a reference straight through to `ContentTag`/`LinkTag`/`ImageTag` — those already handle the loading internally.

### `connect()` doesn't cover `useEffect` — use `load()` there

`connect()` only catches the "not loaded yet" signal thrown during the component's _render_ phase. If the referenced-content access happens inside a `useEffect` instead (e.g. to read `window.location` first, so it has to run client-side after mount), `connect()` wrapping the component does nothing for it, and without `console` open the error partially fails silently instead of showing a clear stack trace. Wrap that access in `load()` and consume the result via `.then()`, the same way `RedirectComponent` already does for `urlFor(destination)`:

```ts
useEffect(() => {
  load(() => widget.container().get('campaign')).then(setCampaign)
}, [widgetId])
```

### A `provideEditingConfig`'s `propertiesGroups`/`properties` config is cached per group/property key, not per widget class

Scrivito's properties panel appears to cache the rendered editor for a given `propertiesGroups` entry by its `key` (and for `properties`, by the attribute name), rather than per widget class. `defaultWidgetPropertiesGroups` (`src/Widgets/defaultWidgetEditingConfig.tsx`) is deliberately a single shared constant for exactly this reason — every widget class passes the literal same `key: 'spacing-group'` into that cache.

Don't turn a shared `propertiesGroups`/`properties` array into a function that bakes widget-specific data into its `component` closure per call site: whichever widget class's config gets cached first "wins" that key, and switching to a different widget class can keep showing the first one's stale data instead of calling `component` again. If an editor needs widget-specific data, read it live inside the component itself, keyed off the actual `widget` passed in (e.g. `widget.objClass()`), the way `SpacingEditor` (`src/Components/ScrivitoExtensions/SpacingEditor/SpacingEditor.tsx`) resolves its placeholders via `widgetSpacingFallbacksFor(widget.objClass())` — that can't go stale since it's recomputed from the actually-selected widget on every render.

### Custom editors for repeated/list structures: derive DOM `id`s from the full path, not the local label

A custom editor that renders a recursive or list-like structure (array items, nested objects, …) and pairs `<label htmlFor>` with an input `id` must build that `id` from the value's full path in the structure, not from its local key/label. The same key (`name`, `flag`, …) commonly repeats at different places in the tree, and an `id` derived only from the label collides across all of them — clicking one entry's label then focuses/toggles a different entry's input instead, since `id`s must be unique per the HTML spec but nothing enforces that at render time. See `fieldElementId` in `JsonEditor`'s node renderer (`src/Components/ScrivitoExtensions/JsonEditor/JsonNodeEditor.tsx`): it encodes each path segment with `encodeURIComponent` (so values with spaces/special characters stay valid) and joins them with `/` — a character `encodeURIComponent` never produces, so an escaped segment can never be mistaken for the separator — to get a stable, unique id per node. See [docs/json-editor.md](docs/json-editor.md) for the editor this pattern lives in.

## Leaflet (OpenStreetMap widget)

### A layer's min/max zoom is registered asynchronously — listen for `zoomlevelschange`, not just `zoom`

A `TileLayer` (or any Leaflet layer with its own `minZoom`/`maxZoom`) registers those bounds with the map in its own mount effect, not during the map's own first render. A component that reads `map.getMinZoom()`/`map.getMaxZoom()` on its first render (e.g. to compute a percentage) can see `Infinity` for `getMaxZoom()` at that point, before any layer has mounted.

That stale read then goes uncorrected if the component only re-renders on a `'zoom'` event: when there's no marker (so `FitBounds` never calls `setView`/`fitBounds`), the zoom level never actually changes, so `'zoom'` never fires either — nothing ever triggers a re-render to pick up the now-correct bounds. Leaflet fires a dedicated `'zoomlevelschange'` event specifically when a layer's min/max zoom registers or changes (independently of the zoom level itself); also listen for that one. See `ZoomLevelIndicator` (`src/Widgets/OpenStreetMapWidget/ZoomLevelIndicator.tsx`), which listens for both and reads `zoom`/`minZoom`/`maxZoom` live on every render (via a `useReducer` tick instead of mirroring `zoom` in state) rather than risk a React state-equality bailout on a `'zoomlevelschange'` firing with an unchanged zoom value.

## Localization

UI copy (as opposed to editor-authored page content) goes through `useTranslate()` (`src/Localization/useTranslate.ts`), not ad-hoc `switch (currentLanguage())` blocks.

- `const t = useTranslate(extra?)` returns a `t(key, params?)` function. Keys are dot-grouped (`"Group.key"`) and resolved against the nested JSON catalogs in `src/Localization/{de,en,fr,pl}.json` — add app-wide strings there.
- A component that needs its own strings without editing the shared catalogs can colocate a `<Component>.translations.json` (shaped `{ de: { Group: { key: '...' } }, en: {...} }`) and pass it as `useTranslate`'s argument — see `SearchResultsComponent.tsx` + `SearchResultsComponent.translations.json`. Each component/sub-component calls `useTranslate(translations)` itself; there's no shared instance to thread through.
- A translated string can contain `{{placeholder}}`s (e.g. `"There are {{count}} results"`); pass the values as `t`'s second argument: `t('Key', { count: results.length })`. A placeholder without a matching value is left in place, with a `console.warn`.
- Fallback order for a given key: the `extra` tree for the current language, then the global catalog for the current language, then `extra.en`, then the global `en` catalog, then the raw key itself (logged via `console.warn`, so a missing translation is noticeable but doesn't crash). Interpolation (if `params` is given) happens after that lookup, on whichever string was found.
- `useTranslate()` reads Scrivito's `currentLanguage()`, so — same as other Scrivito data access (see "Wrap in `connect()`" above) — call it only from a component that's already wrapped in `connect()`.
- `src/Components/App/Loading.tsx` still uses the old `switch (currentLanguage())` pattern; migrate it to `useTranslate()` opportunistically when next touching that file, rather than as a standalone change.

## Imports

Prefer the `src/...` alias over relative `../../` paths, e.g. `import { ensureString } from 'src/utils/ensureString'`. It's configured in `vite.config.ts` (`resolve.alias`), `vitest.config.ts` (same), `tsconfig.json` (`paths`), and `eslint.config.mjs` (via `eslint-import-resolver-typescript`).

`tsconfig.json` sets `baseUrl` and `"ignoreDeprecations": "6.0"` only because the ESLint resolver needs `baseUrl` to resolve `paths` — TypeScript itself doesn't require it. This will need revisiting once TypeScript 7 removes `baseUrl` support.

## Stylesheets

SCSS files can `@use` other stylesheets by path from `src/assets/stylesheets/` without relative `../` segments, e.g. `@use 'utils/variables' as *;` from anywhere. This works via Sass `loadPaths` configured in `vite.config.ts` (`css.preprocessorOptions.scss.loadPaths`), not via TypeScript/ESLint tooling.
