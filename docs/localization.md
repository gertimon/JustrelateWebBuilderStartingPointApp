# Adding and using translated strings

UI copy — anything shown to a visitor that isn't editor-authored page content — goes through `useTranslate()` (`src/Localization/useTranslate.ts`), not a hand-rolled `switch (currentLanguage())`. The site supports `de`/`en`/`fr`/`pl` (`LANGUAGES` in `src/Localization/Language.ts`), with `en` as the fallback whenever a language or key is missing.

```tsx
const t = useTranslate()
return <p>{t('SearchResult.resultsFor')}</p>
```

`t` is a `(key, extra?, params?) => string` function bound to the current page's language. The three pieces below — the global catalog, per-component `extra` files, and `params` interpolation — can be combined freely.

## 1. Adding an app-wide string

Most strings belong in the shared catalog: `src/Localization/{de,en,fr,pl}.json`. Keys are dot-grouped (`"Group.key"`) and the JSON files are nested by group, so a translator can see all of one component's strings together:

```json
// en.json
{
  "MyWidget": {
    "ctaLabel": "Learn more"
  }
}
```

Add the same group/key to **all four** files (even if you're only sure of the English copy for now — put a placeholder in the others rather than skipping them, so the fallback-to-English behavior below stays the exception, not the rule). Then call it from a component:

```tsx
const t = useTranslate()
t('MyWidget.ctaLabel')
```

## 2. Scoping a string to one component

If a string is only used by one Scrivito component and you'd rather not add it to the shared catalog (e.g. a one-off, or to avoid unrelated merge conflicts in the global files), colocate a `<ComponentFile>.translations.json` next to it — this repo's usual suffix-sibling convention, the same as `*.test.tsx` or `*EditingConfig.tsx`. It's keyed by language first, then the same nested group/key shape as the global catalogs:

```json
// MyComponent.translations.json
{
  "de": { "MyWidget": { "ctaLabel": "Mehr erfahren" } },
  "en": { "MyWidget": { "ctaLabel": "Learn more" } },
  "fr": { "MyWidget": { "ctaLabel": "En savoir plus" } },
  "pl": { "MyWidget": { "ctaLabel": "Dowiedz się więcej" } }
}
```

Import it and pass it as `t`'s second argument:

```tsx
import translations from './MyComponent.translations.json'
// ...
const t = useTranslate()
t('MyWidget.ctaLabel', translations)
```

See `src/Objs/SearchResults/SearchResultsComponent.tsx` + `SearchResultsComponent.translations.json` for a real example. An `extra` file doesn't need every language filled in — whatever's missing falls through to the global catalog, then to English (see "Fallback order" below).

## 3. Interpolating dynamic values

A translated string can contain `{{name}}` placeholders, filled in from `params` (`t`'s third argument):

```json
// en.json
{ "SearchResult": { "resultsCount": "{{count}} results found" } }
```

```tsx
t('SearchResult.resultsCount', undefined, { count: results.length })
// -> "12 results found"
```

Pass `undefined` for `extra` if the key lives in the global catalog and you only need `params`. A placeholder with no matching entry in `params` is left in the output as-is, with a `console.warn` — the same "noticeable but non-crashing" philosophy as a missing translation key.

## Fallback order

For a given `key`/`language`, `translate()` (the pure function `useTranslate()` is built on, in `src/Localization/translate.ts`) resolves in this order, stopping at the first match:

1. `extra[language]`
2. the global catalog for `language`
3. `extra.en`
4. the global `en` catalog
5. the raw `key` itself, logged via `console.warn`

Interpolation happens after this lookup, on whichever string was found — so a `params` placeholder works the same regardless of which step resolved the string.

## The `connect()` requirement

`useTranslate()` reads Scrivito's `currentLanguage()` under the hood, so — same as any other Scrivito data access (see [docs/testing.md](testing.md) and the root `CLAUDE.md`'s "Wrap in `connect()`" section) — only call it from a component that's already wrapped in `connect()`. Every call site in this codebase already is, since `currentLanguage()` is suspected to throw Scrivito's "content not loaded yet" render-phase signal otherwise; this hasn't been confirmed against a real (non in-memory) backend, so don't go out of your way to use it unconnected.

## Adding a fifth language (rare)

The language set isn't just data — it's hardcoded in a few places, since a new language changes what "complete" means for every catalog:

1. Add the code to `LANGUAGES` in `src/Localization/Language.ts`.
2. Add a new `src/Localization/<code>.json` global catalog (copy `en.json`'s structure as a starting point).
3. Go through every `*.translations.json` per-component file and add the new language too, where it matters — anything you skip silently falls back to English via the chain above, which is fine for low-priority strings but easy to forget for ones that matter.
4. If the new language should show a native-language label in `LanguageSwitch` (e.g. in its own language's switcher), add it to the `LanguageName` group in all four (now five) global catalogs.

## Testing

Mock the language via Scrivito's `currentLanguage`, the same way existing tests do (e.g. `src/Components/App/Loading.test.tsx`, `src/Localization/useTranslate.test.ts`):

```ts
import * as Scrivito from 'scrivito'

vi.spyOn(Scrivito, 'currentLanguage').mockReturnValue('de')
```

`translate()` itself is a pure function and needs no mocking — see `src/Localization/translate.test.ts` for catalog/fallback/interpolation test cases to model new ones on.
