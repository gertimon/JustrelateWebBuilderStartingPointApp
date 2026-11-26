# CLAUDE.md

Project-specific guidance for AI assistants working in this repo. See [readme.mdown](readme.mdown) for a feature overview and setup instructions.

## Testing

Tests are colocated next to the code they test (`Loading.tsx` → `Loading.test.tsx`), written in TypeScript, using Vitest + React Testing Library. Vitest runs with `environment: 'jsdom'` and `globals: true` (see `vitest.config.ts`), so `describe`/`it`/`expect`/`vi` are available without imports.

### Scrivito's in-memory tenant has limitations

Tests run against Scrivito's in-memory tenant (configured in `src/test/setup.ts`). It does **not** support:

- `Scrivito.urlFor()`
- `Scrivito.currentPage()`
- The Search API (`Obj.versionsOnAllSites()`, `Obj.all()`, `.where(...)`, etc.)

Stub the first two with `vi.spyOn`:

```ts
vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/my-page')
vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
```

For code that depends on the Search API (e.g. `hreflangAlternates`, parts of `getMetadata`), don't try to make the in-memory tenant simulate it — mock the module instead:

```ts
vi.mock('src/utils/hreflangAlternates', () => ({
  hreflangAlternates: () => [],
}))
```

### Create Objs/Widgets via the typed class, not `getClass()`

`Scrivito.getClass('Name')` returns an untyped `AppClass | WidgetClass | null` union with no `.create()` guarantee, so it doesn't type-check well in tests. Import the already-typed class directly instead:

```ts
import { Page } from 'src/Objs/Page/PageObjClass'
const page = Page.create({ title: 'My Page' })
```

```ts
import { HeadlineWidget } from './HeadlineWidgetClass'
const widget = new HeadlineWidget({ headline: 'Hi' })
```

Widgets usually need to be included in an Obj's `body` (widgetlist) before `widget.get()` works as expected, e.g. `Page.create({ body: [widget] })`.

### `<title>`/`<link>`/`<meta>` render into `document.head`

Components like `CurrentPageMetadata` render head tags via React's head management. They're hoisted to `document.head`, not into the React Testing Library `container`. Query against `document`:

```ts
expect(document.querySelector('title')).toHaveTextContent('My Page')
```

### Partial mocks need a cast

Stubbing a Scrivito function to return a partial fake object (e.g. only `language()`/`siteId()`) fails type-checking against the full interface. Cast explicitly:

```ts
vi.spyOn(Scrivito, 'currentPage').mockReturnValue({
  language: () => 'de',
  siteId: () => 'de',
} as unknown as Scrivito.Obj)
```

### Type-checking for tests is already configured

`tsconfig.json` includes `"types": ["vitest/globals", "@testing-library/jest-dom/vitest"]`, so Vitest globals and jest-dom matchers (`toHaveAttribute`, `toBeInTheDocument`, …) type-check without any per-file setup.

## Imports

Prefer the `src/...` alias over relative `../../` paths, e.g. `import { ensureString } from 'src/utils/ensureString'`. It's configured in `vite.config.ts` (`resolve.alias`), `vitest.config.ts` (same), `tsconfig.json` (`paths`), and `eslint.config.mjs` (via `eslint-import-resolver-typescript`).

`tsconfig.json` sets `baseUrl` and `"ignoreDeprecations": "6.0"` only because the ESLint resolver needs `baseUrl` to resolve `paths` — TypeScript itself doesn't require it. This will need revisiting once TypeScript 7 removes `baseUrl` support.

## Stylesheets

SCSS files can `@use` other stylesheets by path from `src/assets/stylesheets/` without relative `../` segments, e.g. `@use 'utils/variables' as *;` from anywhere. This works via Sass `loadPaths` configured in `vite.config.ts` (`css.preprocessorOptions.scss.loadPaths`), not via TypeScript/ESLint tooling.
