# CLAUDE.md

Project-specific guidance for AI assistants working in this repo. See [readme.mdown](readme.mdown) for a feature overview and setup instructions.

## Testing

Tests are colocated next to the code they test (`Loading.tsx` → `Loading.test.tsx`), written in TypeScript, using Vitest + React Testing Library. Vitest runs with `environment: 'jsdom'` and `globals: true` (see `vitest.config.ts`), so `describe`/`it`/`expect`/`vi` are available without imports.

### Always export Obj/Widget components by name

`provideComponent(SomeClass, ({ page }) => ...)` with an inline function has no reference you can import and render in isolation — and there's no public way to render an obj through its registered component other than `<CurrentPage />`, which doesn't honor a mocked `Scrivito.currentPage()` (see below). Always extract and export the component first, then pass it to `provideComponent`:

```ts
export const PageComponent = ({ page }: { page: Obj }) => (
  <ContentTag tag="main" id="main" content={page} attribute="body" />
)
provideComponent(Page, PageComponent)
```

### Mocking `window.location.replace`

jsdom's `window.location.replace` can't be spied on directly with `vi.spyOn` — it throws `Cannot redefine property: replace`. Replace the whole `location` object instead:

```ts
function mockLocationReplace() {
  const replace = vi.fn()
  Object.defineProperty(window, 'location', {
    value: { ...window.location, replace },
    writable: true,
    configurable: true,
  })
  return replace
}
```

### Scrivito's in-memory tenant has limitations

Tests run against Scrivito's in-memory tenant (configured in `src/test/setup.ts`). It does **not** support:

- `Scrivito.urlFor()`
- `Scrivito.currentPage()`
- `Obj.root()` (it resolves the root object via a search query)
- The Search API (`Obj.versionsOnAllSites()`, `Obj.all()`, `.where(...)`, etc.)

Stub these with `vi.spyOn`:

```ts
vi.spyOn(Scrivito, 'urlFor').mockReturnValue('https://example.com/my-page')
vi.spyOn(Scrivito, 'currentPage').mockReturnValue(page)
vi.spyOn(Scrivito.Obj, 'root').mockReturnValue(root)
```

For code that depends on the Search API (e.g. `hreflangAlternates`, parts of `getMetadata`), don't try to make the in-memory tenant simulate it — mock the module instead:

```ts
vi.mock('src/utils/hreflangAlternates', () => ({
  hreflangAlternates: () => [],
}))
```

### Some Scrivito components bypass the mockable public API

Components like `LinkTag` and `ChildListTag` sometimes call Scrivito-internal functions instead of the public named exports, so `vi.spyOn(Scrivito, 'urlFor')`/`vi.spyOn(Scrivito, 'currentPage')` doesn't affect them. Observed cases:

- `LinkTag`'s resolved `href` ignores a mocked `urlFor` (it renders a `#SCRIVITO_UNAVAILABLE_...` placeholder instead) — don't assert on its exact `href` value.
- `ChildListTag` with `parent={undefined}` falls back to resolving the current page internally, which throws in-memory even if `Scrivito.currentPage` is mocked. Always pass an explicit `Obj` as `parent` in tests.

### `.get()` on a reference attribute returns a fresh wrapper each time

`obj.get('someReference')` doesn't return the same JS object instance you originally passed in (even though it represents the same content) — it re-wraps it. So `vi.spyOn(originalInstance, 'someMethod')` doesn't affect calls made on the object returned by `.get()`. Mock the class's `.prototype` instead:

```ts
vi.spyOn(Image.prototype, 'contentUrl').mockReturnValue(
  'https://example.com/image.jpg',
)
```

Since prototype mocks are easy to leak into unrelated tests, pair this with `afterEach(() => vi.restoreAllMocks())` in that test file.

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

### Advancing fake timers needs `act()`

Components that update state from a `setTimeout`/`setInterval` callback (e.g. `Slider`'s autoplay) need `vi.advanceTimersByTime(...)` wrapped in `act()` from `@testing-library/react`, otherwise the timer fires but React doesn't flush the resulting DOM update before your assertion runs:

```ts
vi.useFakeTimers()
render(<Slider slides={slides} autoScrollInterval={3} />)
act(() => vi.advanceTimersByTime(3000))
```

### Type-checking for tests is already configured

`tsconfig.json` includes `"types": ["vitest/globals", "@testing-library/jest-dom/vitest"]`, so Vitest globals and jest-dom matchers (`toHaveAttribute`, `toBeInTheDocument`, …) type-check without any per-file setup.

## Imports

Prefer the `src/...` alias over relative `../../` paths, e.g. `import { ensureString } from 'src/utils/ensureString'`. It's configured in `vite.config.ts` (`resolve.alias`), `vitest.config.ts` (same), `tsconfig.json` (`paths`), and `eslint.config.mjs` (via `eslint-import-resolver-typescript`).

`tsconfig.json` sets `baseUrl` and `"ignoreDeprecations": "6.0"` only because the ESLint resolver needs `baseUrl` to resolve `paths` — TypeScript itself doesn't require it. This will need revisiting once TypeScript 7 removes `baseUrl` support.

## Stylesheets

SCSS files can `@use` other stylesheets by path from `src/assets/stylesheets/` without relative `../` segments, e.g. `@use 'utils/variables' as *;` from anywhere. This works via Sass `loadPaths` configured in `vite.config.ts` (`css.preprocessorOptions.scss.loadPaths`), not via TypeScript/ESLint tooling.
