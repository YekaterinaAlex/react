# Decision log — Character Catalog (Task 2)

## 2026-12-14 — Router selection

- **Did:** Reviewed the task spec and the overall order of work; compared React Router and TanStack Router. No code yet.
- **Options considered:** React Router vs TanStack Router. Criteria: API for nested layouts / path params / search params, data-loading model, setup & learning cost, type safety, and how the router pairs with later state/query choices. Reading: `docs/router.md` §1, §3, §6; TanStack Router official docs.
- **Decision & justification:** React Router — "Supports all required routing features. Compatible with future state management solutions."
- **Concepts explained:** React Router's three modes (declarative / data / framework); `useSearchParams` returns strings you parse yourself vs TanStack's typed `validateSearch`/`useSearch`; type-checked links/params in TanStack; both use `<Outlet />` for nested layouts.
- **TODO:** Decide data vs declarative mode; then URL schema for page / search / selected item.

## 2026-12-14 — React Router mode

- **Did:** Compared React Router's declarative and data modes. No code yet.
- **Options considered:** Declarative mode (`<BrowserRouter>` + `<Routes>`, fetching inside components) vs data mode (`createBrowserRouter` + `RouterProvider`, route `loader`s, `useNavigation`, `errorElement`). Criteria: where fetching lives, how loading/errors are handled, testability with a mocked network, app size. Reading: `docs/router.md` §2 (Installation Declarative Mode, Routing), §3 (Router Provider, Browser Router).
- **Decision & justification:** Data mode — "Opportunity to learn advanced routing concepts."
- **Concepts explained:** `loader` + `useLoaderData`, `useNavigation` for pending state, `errorElement` for route errors; `<Outlet />`, `useParams`, `useSearchParams` and the `*` catch-all work in both modes.
- **TODO:** Decide the URL schema for page / search / selected item.

## 2026-12-14 — URL structure

- **Did:** Designed the URL schema for pagination, search and the selected character. No code yet.
- **Options considered:** All in query params (`/?page=2&search=rick&details=5`) vs detail as a path segment + page/search as query params (`/character/5?page=2&search=rick`) vs everything in the path (`/2/5`). Criteria: shareable/bookmarkable links, Back/Forward behaviour, detail rendered as a child route via `<Outlet />`, page/search surviving when the detail closes, resetting page to 1 on a new search. Reading: `docs/router.md` §2 (URL values), §6 (`useParams`, `useSearchParams`).
- **Decision & justification:** Hybrid — list at `/?page=2&search=rick`, detail at `/character/5?page=2&search=rick`, closing returns to `/?page=2&search=rick`. "This separation allows me to open and close the detail panel while preserving the current page and search query."
- **Concepts explained:** Path params vs query params; why a plain `<Link to="/character/5">` would drop the query string; the page must always be present in the URL (`?page=1` by default).
- **TODO:** Sketch the route tree (layout, list parent with detail child, About, `*` 404) and decide which routes get loaders; work out how links preserve the query and how `?page=1` is guaranteed on first load.

## 2026-12-14 — E2E test structure

- **Did:** Chose how Playwright specs in `e2e/` will be organized. No code yet.
- **Options considered:** Inline specs (locators and steps written directly in each test) vs page-object helpers. Criteria: number of specs (4 journeys), how often selectors repeat across specs, cost of a label/role change, readability and explainability at review; keep E2E on user-visible behaviour against the built app. Reading: Playwright docs — Intro, Locators, Page Object Models (via `docs/README.md`).
- **Decision & justification:** Inline specs — "Inline tests are straightforward to read and debug. Avoids unnecessary abstraction and complexity."
- **Concepts explained:** What a page object is; E2E runs against `pnpm build && pnpm preview`; with the real API, assertions on exact data are fragile.
- **TODO:** Define E2E scope — one user-visible assertion per journey (pagination, open/close detail, search resets page, 404 + link back); decide real API vs mocked network for E2E. Route-tree sketch still open from the URL-structure step.

## 2026-12-14 — Router setup & route tree

- **Did:** Student installed `react-router` (v8) and wrote the data-mode router (`src/router/router.tsx`, `createBrowserRouter` + `RouterProvider` from `react-router/dom` in `App.tsx`): `RootLayout` (nav + `<Outlet />`) → catalog route at `/` (`CatalogPage` with its own `<Outlet />`) → child `character/:id` (`CharacterDetails`); siblings `/about` and `*` (404). Placeholder pages in `src/pages/`, layout in `src/layouts/`. Coach ran lint / types / tests and reviewed: lint, tsc and unit test pass; `pnpm format` fails on `AboutPage.tsx`.
- **Options considered:** For the list route: a route with `path`, an `index` route, or a pathless layout route; detail as a sibling vs a child of the list. Criteria: list must stay visible on `/character/:id`, URL must match the hybrid schema. Reading: `docs/router.md` §2 (Routing: nested, layout and index routes), §4 (Outlet).
- **Decision & justification:** Detail nested under the catalog route — "I nested CharacterDetails under CatalogPage because I need to display the character list and the detail panel simultaneously."
- **Concepts explained:** Relative child paths are joined to the parent's; a parent stays rendered while a child matches; `index` routes can't have children; pathless layout routes; `RouterProvider` import path in v8.
- **TODO:** Fix formatting; add author info to About; avoid two `<h1>`s on the detail URL. Open questions for the student: redundant `path: '/'` on the catalog route, absolute vs relative paths, how `?page=1` is guaranteed on direct visits (loader `redirect`), `NavLink end` on detail URLs, export convention, stale comment in `App.tsx`. `*` placement explained (see below).
- **Student explained:** `<Outlet />` — "renders the matched child route inside its parent component; without it in CatalogPage, /character/5 would still show RootLayout and CatalogPage, but CharacterDetails would not be rendered." Coach added: the route still matches, so there is no 404 or error — the panel silently disappears (a good case for an RTL test).
- **Student explained:** `*` inside RootLayout's children — "so the 404 page keeps the header and nav."

## 2026-12-14 — Loaders & API layer

- **Did:** Planned data loading; no code yet. Two loaders: catalog route (character list from `?page` / `?search`) and `character/:id` (single character).
- **Options considered:** (A) `fetch` inline in each loader vs (B) a separate `src/api/` module the loaders call. Criteria: what unit tests mock (global `fetch` vs own functions), where response types live, reuse across two loaders, where the API's "404 on empty search" quirk is handled. Reading: React Router Route API (`loader`), Rick & Morty character endpoint docs.
- **Decision & justification:** (B) separate API module — "Separation of Concerns. I want to separate routing logic from HTTP request logic." Loader placement (catalog + detail) identified by the student.
- **Concepts explained:** Loader arguments `params` and `request` (`new URL(request.url).searchParams`); on `/character/:id` both matching loaders run; `shouldRevalidate` exists to avoid refetching the list when only the detail changes (not needed yet).
- **TODO:** Student to state which loader argument each loader reads; define response types; write `src/api/` functions; handle empty-search 404; guarantee `?page=1` (loader `redirect`). Earlier fixes (format, About author info, single `<h1>`) still open.

## 2026-12-15 — Empty search results

- **Did:** Decided how the list handles a search with no matches (the API answers `404` for `?name=` with no results). No code yet.
- **Options considered:** Treat the 404 as an empty list (empty state in the UI) vs let it throw to the route's `errorElement`. Criteria: is "no matches" a failure or a valid result, what the user should see, how to tell it apart from network errors / 5xx. Reading: Rick & Morty character endpoint docs (filtering); React Router `loader` / `errorElement`.
- **Decision & justification:** Empty state — "the absence of matching characters is not a technical error."
- **Concepts explained:** A thrown loader error goes to `errorElement`; `response.ok` vs specific status codes.
- **TODO:** Implement in `getCharacters`: map only the empty-search 404 to an empty result, keep throwing on other failures. Decide how the detail route treats a 404 for an unknown id.

## 2026-12-15 — Page validation & out-of-range pages

- **Did:** Designed how the catalog handles a missing/invalid `?page` and a page beyond the last one. No code yet.
- **Options considered:** For a missing/invalid page: `redirect()` from the loader vs silently treating it as page 1. For a 404 on the list: telling "no matches" apart from "page out of range" (the API returns 404 for both). Criteria: URL always matching the visible page, preserving `pathname` (open detail) and `search` in the redirect target, history behaviour (`redirect` vs `replace`), number of API requests. Reading: React Router `redirect` docs; Rick & Morty character endpoint (pagination, filtering).
- **Decision & justification:** Missing or invalid `page` → `redirect()` from the loader — "чтобы URL всегда соответствовал фактическому состоянию приложения" (so the URL always matches the app's actual state). For a 404: "make an additional fetch request to the first page with the same search query only when a request for a page greater than 1 returns a 404 status. This avoids unnecessary API requests and helps distinguish empty search results from out-of-range pages."
- **Concepts explained:** The catalog loader also runs on `/character/:id`, so a redirect target must keep the pathname and other query params; `page` count is only known after a fetch; `redirect` vs `replace` and the Back button.
- **TODO:** Define "invalid" (`abc`, `0`, negatives, `2.5`); decide what happens when page 1 succeeds (page out of range) — and whether that logic lives in the API layer or the loader. Still open: detail-route 404, `params` vs `request`.

## 2026-12-15 — Request cancellation

- **Did:** Decided whether stale loader requests are cancelled at the HTTP level. No code yet.
- **Options considered:** (A) pass the loader's `request.signal` through the API functions to `fetch` vs (B) rely on the router discarding stale loader results. Criteria: how often requests go stale (fast paging, search typing), whether the API layer should know about cancellation, testability, interaction of `AbortError` with the 404 handling. Reading: React Router Route API (`loader` `request`), MDN `AbortController` / `AbortSignal`.
- **Decision & justification:** (A) pass `request.signal` to `fetch` — student raised the topic as "cancellation of outdated requests"; one-line reason for A over B still to be given.
- **Concepts explained:** The router aborts `request.signal` when a navigation is superseded; without it, stale results are still ignored but the HTTP request keeps running; aborted `fetch` rejects with `AbortError`.
- **TODO:** Add an optional `signal` parameter to the API functions; make sure an `AbortError` is not mistaken for an empty result or out-of-range page.

## 2026-12-15 — API layer implemented (review)

- **Did:** Student wrote `src/types/Character.ts` (`Character`, `CharactersResponse`, discriminated union `CharactersResult` = `success` / `empty` / `out-of-range`) and `src/api/characters.ts` (`getCharacters(page, search, signal)`, `getCharacterById(id, signal)`), implementing the logged decisions: separate API layer, empty state on 404 for page 1, page-1 re-fetch on 404 for page > 1, `signal` passed to `fetch`. API layer returns `out-of-range` with `totalPages` so the loader (not the API) decides the redirect. Coach review: lint, tsc, format clean.
- **Options considered:** n/a — implementation of earlier decisions.
- **Decision & justification:** Detail 404 is thrown as an error (`'Character not found'`) — chosen in code; student's one-line reason still to be given.
- **Concepts explained:** Discriminated unions and narrowing on `status`; `as` assertions are compile-time only (no runtime validation); an aborted `fetch` rejects before any status check, so it cannot be read as `empty`.
- **TODO:** Review points for the student: fall-through when page 1 succeeds but `page <= totalPages`; any 404 on page 1 counts as "empty"; how the UI tells "not found" from "failed" for the detail; `/api/character/1,2` returns an array; who guarantees `page` is a positive integer; whitespace-only search; duplicated base URL. Reason for A over B (cancellation) and `params` vs `request` still owed.

## 2026-12-15 — Loader file placement

- **Did:** Decided where loader functions live. No loader code yet.
- **Options considered:** Raised and decided by the student before the coach laid out alternatives. Realistic options: loader exported from the page/component file vs a separate `loaders/` module vs defined inline in the router config. Criteria: cohesion of a route's data + UI, fast-refresh behaviour when a component file also exports non-components, testability of the loader in isolation, consistency (detail component lives in `components/`).
- **Decision & justification:** Loaders in the page files — "Keep related logic together."
- **Concepts explained:** Vite fast refresh works best when a file exports only components; a non-component export in the same file can make edits fall back to a full reload.
- **TODO:** Decide whether the detail loader goes in `components/CharacterDetails.tsx` or the component moves to `pages/`; write the catalog loader.

## 2026-12-15 — List UI components

- **Did:** Decided to split the list UI out of `CatalogPage`. No component code yet.
- **Options considered:** Raised and decided by the student. Realistic options: render the list inline in `CatalogPage` vs separate `CharacterList` + `CharacterCard` components. Criteria: where each piece is actually reused, which component reads router data (`useLoaderData`) vs receives props, ease of RTL testing in isolation, how the card's link keeps `page`/`search`.
- **Decision & justification:** Separate `CharacterList` and `CharacterCard` — "Reusable components."
- **Concepts explained:** Container (route/page reads loader data) vs presentational components (props only).
- **TODO:** Define each component's props; decide which one knows about the router (links that preserve the query string); empty-state rendering for `status: 'empty'`.

## 2026-12-15 — Catalog loader & list rendering (review)

- **Did:** Student implemented `catalogLoader` in `CatalogPage.tsx` (reads `page`/`search` from `request.url`, validates `page` with `Number.isInteger` and `> 0`, redirects to the same pathname with `page=1` keeping other params, calls `getCharacters` with `request.signal`), wired it in `router.tsx`, rendered `success` / `empty` / `out-of-range` via `useLoaderData<typeof catalogLoader>()`; added `CharacterList` / `CharacterCard` (props only, no router hooks), `CatalogPage.css`, author info on About, `<h2>` in details. Updated the App smoke test to mock `getCharacters` with `vi.mock`. Coach review: lint and tsc clean, tests pass; `pnpm format` fails on `src/App.test.tsx`.
- **Options considered:** n/a — implementation of earlier decisions.
- **Decision & justification:** `params` vs `request` answered in code — the catalog loader reads `request` (query string).
- **Concepts explained:** —
- **TODO:** `out-of-range` only shows a message — the URL keeps the wrong page, against the student's "URL always matches state" decision; nested `<main>` (RootLayout + CatalogPage); no `errorElement` yet; no pagination controls, no card → detail link, no search control, no loading indicator yet; `pnpm format:fix`; stale comment in `App.tsx`. Testing-strategy decision (how to render routes in unit tests) not made yet.

## 2026-12-15 — Out-of-range redirect

- **Did:** Student updated `catalogLoader`: `out-of-range` → `redirect` to the same pathname with `page=<totalPages>` (other params kept); `empty` on `page > 1` → `redirect` to `page=1`; removed the "Page N does not exist" message. Coach review: lint and tsc clean, tests pass; `pnpm format` fails on 2 files.
- **Options considered:** Redirect an out-of-range page to the first page vs the last page (`totalPages`). Criteria: what the user most likely wanted, consistency with "URL always matches state", number of extra requests.
- **Decision & justification:** Redirect to the last page — "to keep the user near their results."
- **Concepts explained:** —
- **TODO:** An empty search on `page > 1` now costs 3 requests (page N, page 1, then page 1 again after the redirect); nested `<main>` still present; `errorElement`; `pnpm format:fix`.

## 2026-12-15 — Pagination controls: navigation element

- **Did:** Decided how Prev/Next navigate. No code yet.
- **Options considered:** `<Link>` (real anchor: middle-click, open in new tab, keyboard, visible href) vs `<button>` + `useNavigate()`. Criteria: accessibility and native link behaviour, how a disabled edge (Prev on page 1, Next on last page) is expressed, how the target URL keeps `search` and the current pathname.
- **Decision & justification:** React Router `<Link>` — "Link — обычная внутренняя навигация" (pagination is ordinary in-app navigation).
- **Concepts explained:** —
- **TODO:** How to represent Prev/Next at the edges (an `<a>` has no `disabled`); which component renders the controls and its props (`totalPages` from `data.data.info`); whether the open detail stays open on page change.

## 2026-12-15 — Pagination component (review)

- **Did:** Student added `src/components/Pagination.tsx` + `Pagination.css`: `<nav aria-label="Pagination">` with Prev/Next `<Link>`s and "Page X of Y"; target built from current `useSearchParams()` with only `page` changed and `location.pathname` kept; Prev/Next not rendered at the edges; rendered by `CatalogPage` only on `success`, `currentPage` read from `useSearchParams()`, `totalPages` from `data.data.info.pages`. Coach review: lint and tsc clean, tests pass; `pnpm format` fails on `Pagination.css` and `CatalogPage.tsx` (line width 100, trailing commas).
- **Options considered:** Edge handling: don't render vs non-link text vs `aria-disabled` link. Detail on page change: keep pathname (detail stays open) vs go to `/` (detail closes).
- **Decision & justification:** Edges — links not rendered; detail stays open on page change (pathname kept). Both chosen in code; one-line reasons still to be given.
- **Concepts explained:** A relative `to="?page=2"` resolves against the route where the `<Link>` renders (`/`), so it would drop `/character/:id` — `location.pathname` is what keeps the detail open; in data mode location and loader data update together after loaders finish.
- **TODO:** Reasons for edge handling and keeping the detail open; `Pagination` mixes a prop (`currentPage`) with router hooks (`search`) — decide on one source; layout shift when Prev disappears; arrow characters in the accessible name; nested `<main>`, `errorElement`, `pnpm format:fix` still open.

## 2026-12-15 — Search control

- **Did:** Decided how the search control updates the URL. No code yet.
- **Options considered:** React Router `<Form method="get">` vs a controlled input + `navigate()` / `setSearchParams`. Criteria: how fields become query params, how much navigation code is hand-written, integration with loaders, what happens to `page` on submit, where the form submits (open detail kept or closed), keeping the input in sync with the URL on Back/Forward, trimming / empty search, labelling the input. Reading: React Router `Form` API (`action`, `method`); `docs/router.md` §2 (Navigating).
- **Decision & justification:** `<Form method="get">` — "It automatically converts form fields into URL search parameters, reduces manual navigation logic, and integrates with React Router loaders."
- **Concepts explained:** A GET `<Form>` rebuilds the whole query string from its fields only (so `page` is dropped unless sent); without `action` it submits to the route it renders in; `defaultValue` is read once, so the input won't follow Back/Forward unless remounted (e.g. via `key`); Enter submits a form natively.
- **TODO:** Decide how `page=1` is set on submit (loader redirect vs hidden input) and whether an open detail closes on a new search; trim / empty-search handling; accessible label.

## 2026-12-16 — Search: detail on new search

- **Did:** Decided what happens to an open detail panel when a new search is submitted. No code yet.
- **Options considered:** Submit to `/` (detail closes) vs submit to the current pathname (detail stays open). Criteria: whether the open character can still be in the new results, what a `<Form>` without `action` submits to, consistency with pagination (which keeps the detail open).
- **Decision & justification:** Close the detail on a new search — "the previously selected character may not match the new search results."
- **Concepts explained:** A `<Form>` with no `action` submits to the route it renders in; an explicit `action` fixes the target regardless of where the form lives.
- **TODO:** Decide how `page=1` is set on submit (loader redirect vs hidden input); trim / empty-search handling; accessible label; where `SearchForm` is rendered.

## 2026-12-16 — Search: page reset on submit

- **Did:** Decided how a new search resets pagination. No code yet.
- **Options considered:** Rely on the loader's missing-page redirect to add `page=1` vs send `page=1` from the form via a hidden input. Criteria: number of navigations per search, whether "search resets to page 1" is explicit in the code, readability.
- **Decision & justification:** Hidden input `page=1` — "to reset pagination directly and avoid an unnecessary redirect."
- **Concepts explained:** A GET `<Form>` serialises all named fields, including hidden inputs, in DOM order.
- **TODO:** Write `SearchForm.tsx`; trim / empty-search handling; accessible label; where `SearchForm` is rendered; explicit `action` vs implicit target.

## 2026-12-16 — SearchForm (review)

- **Did:** Student wrote `src/components/SearchForm.tsx` + `SearchForm.css`: `<Form method="get" action="/">` with `type="search"` input `name="search"` (`defaultValue` from `useSearchParams`, `aria-label`, placeholder), hidden `page=1`, submit button; rendered in `CatalogPage` above the list. `CatalogPage` root changed from `<main>` to `<section>` (fixes the nested `<main>`). Coach review: lint and tsc clean, tests pass; `pnpm format` fails on `CatalogPage.tsx`.
- **Options considered:** n/a — implementation of the logged search decisions.
- **Decision & justification:** Explicit `action="/"` makes "close the detail on a new search" visible in code; hidden `page=1` implements the page reset — both as logged earlier.
- **Concepts explained:** `defaultValue` is read only on mount and `CatalogPage` stays mounted between searches, so the input doesn't follow Back/Forward without a `key`; hidden-input order sets query-param order.
- **TODO:** Add `key` so the input follows the URL; decide trimming / whitespace-only / empty `search=`; `pnpm format:fix`. Still open: `errorElement`, loading indicator (`useNavigation`), card → detail link, detail loader, testing strategy (coverage ~28%).

## 2026-12-17 — Detail loader: validate the id

- **Did:** Decided to validate `:id` in the detail route's loader before calling the API. No loader code yet.
- **Options considered:** Validate `params.id` in the loader vs pass it straight to `getCharacterById` and let the API reject it. Criteria: wasted requests for impossible ids, where route-param validation belongs vs data fetching, odd inputs the API accepts (`1,2` returns an array). Reading: React Router `loader` (`params`), `data()` / `isRouteErrorResponse`.
- **Decision & justification:** Validate in the loader — "Client-side validation prevents unnecessary API requests with invalid IDs and separates route parameter validation from API data fetching."
- **Concepts explained:** `/api/character/1,2` returns an array, not a `Character`; `Number("007")` is `7`; invalid-id outcomes: redirect to the list, throw a 404 to the error UI, or treat like a missing id.
- **Valid id rule (student):** `/^[1-9]\d*$/.test(id)` — a positive integer with no leading zeros. Coach checked it: accepts `5`, `42`; rejects `abc`, `0`, `-3`, `2.5`, `1,2`, `007`, ` 5`, `1e1`, empty.
- **Invalid-id outcome (student):** throw a 404 — "so the error UI shows Character not found." Options were: redirect to the list, throw a 404 to the error UI, or treat like a missing id.
- **TODO:** Make a missing id (`999999`, currently a plain `Error` from `getCharacterById`) consistent with the invalid-id 404; place an `errorElement` on the detail route so the list stays visible; write the loader in the detail component file and wire it in `router.tsx`. Search review fixes (`key`, trimming) were committed without being applied — still open.

## 2026-12-17 — Detail loader (review)

- **Did:** Student added `characterLoader` in `src/components/CharacterDetails.tsx` (handles `params.id` being `undefined`, validates with `/^[1-9]\d*$/`, throws `new Response('Character not found', { status: 404 })`, calls `getCharacterById(id, request.signal)`), wired it in `router.tsx`; changed `getCharacterById` to throw a `404` `Response` instead of a plain `Error`, so invalid and missing ids now fail the same way without the API layer importing React Router. Coach review: tsc clean, tests pass; lint passes with 1 warning (`require-unicode-regexp`); `pnpm format` fails on `characters.ts` and `router.tsx` (editor reformatting at 80 cols, trailing commas removed).
- **Options considered:** n/a — implementation of the logged detail-loader decisions.
- **Decision & justification:** Missing id converted in the API layer using the web-standard `Response` (keeps "no React Router in the API layer").
- **Concepts explained:** A thrown error renders the nearest `errorElement` above the throwing route; with none defined, React Router's default error screen replaces the whole app; `isRouteErrorResponse` recognises thrown `Response`s.
- **TODO:** Add an error UI on the detail route (list must stay visible); `CharacterDetails` still ignores loader data (`useLoaderData`); loading indicator and close control (Feature 4); add the `u` regex flag; fix editor formatter / `pnpm format:fix`; reason why a missing character is an error (not an empty state) still owed; `CharacterDetails` location (`components/` vs `pages/`) still open.

## 2026-12-17 — Detail error UI (review)

- **Did:** Student added `CharacterDetailsErrorBoundary` in `CharacterDetails.tsx` (`useRouteError()` + `isRouteErrorResponse(error) && error.status === 404` → "Character not found.", otherwise "Failed to load character details.") and set it as the detail route's `ErrorBoundary`, so only the detail panel is replaced and the list stays visible. Coach review: tsc clean, tests pass; lint passes with the `require-unicode-regexp` warning; `pnpm format` fails on `characters.ts`.
- **Options considered:** Error UI on the detail route vs on the catalog/root route (criterion: the list must stay visible when only the detail fails).
- **Decision & justification:** Detail-route `ErrorBoundary` — implements the logged "404 → error UI shows Character not found" decision.
- **Concepts explained:** A route's `ErrorBoundary` renders in that route's place inside the parent `<Outlet />`; 404 vs other failures distinguished with `isRouteErrorResponse`.
- **TODO:** Error state has no way back to the list (close link keeping `page`/`search`); catalog and root routes still have no error UI (list fetch failure → default error screen); `CharacterDetails` still ignores loader data; loading indicator; `u` flag; `pnpm format:fix`.

## 2026-12-17 — Character details view (review)

- **Did:** Student rendered loader data in `CharacterDetails` (`useLoaderData<typeof characterLoader>()`: image, name, status, species, gender, origin, location, episode count) inside an `<aside>`, added `CharacterDetails.css` and styled error messages; `CatalogPage` now uses `useMatch('/character/:id')` to switch to a two-column grid (list + sticky detail panel; stacked with the detail first under 768px) and only renders the `<Outlet />` when a detail is open. Coach review: tsc clean, tests pass; lint passes with the `require-unicode-regexp` warning; `pnpm format` fails on `characters.ts`, `CharacterDetails.tsx`, `CatalogPage.tsx`.
- **Options considered:** n/a — implementation of the master-detail layout from the route-tree decision.
- **Decision & justification:** Detecting an open detail with `useMatch` — chosen in code; one-line reason not yet given.
- **Concepts explained:** `useMatch` vs `useOutlet()` (returns `null` when no child route matches) as ways to know whether a child is rendered.
- **TODO:** Close control (normal + error state) keeping `page`/`search`; loading indicator while details load (Feature 4); card → detail link; status line has no label; image `alt` duplicates the heading; trailing space in the `className` template; `u` flag; `pnpm format:fix`.

## 2026-12-17 — Card → detail navigation

- **Did:** Decided how a card opens its detail. No code yet.
- **Options considered:** `<Link>` / `<NavLink>` (real anchor, active styling) vs `<button>` + `useNavigate()`. Criteria: native link behaviour (open in new tab, keyboard), consistency with pagination, how the target keeps `page`/`search`, which component knows about the router (cards were props-only), accessible name of a whole-card link.
- **Decision & justification:** React Router `<Link>` — one-line reason still to be given.
- **Concepts explained:** —
- **TODO:** Reason; where the link is built (card vs list vs page) and how it keeps the query string; whole card vs name as the link; active-card highlight (`NavLink`?); close control.

## 2026-12-17 — Close control & card link (review)

- **Did:** Student wrapped each `CharacterCard` in a `<Link to={{ pathname: '/character/:id', search: searchParams.toString() }}>` (whole card clickable, query kept, card now reads `useSearchParams`); added `CloseDetailsLink` (`<Link>` to `pathname: '/'` with the current query, `aria-label="Close character details"`, visible `×`) used in the details view and both error states; added card-link and close-button styles. Coach review: tsc clean, tests pass; lint passes with the `require-unicode-regexp` warning; `pnpm format` fails on 4 files.
- **Options considered:** For the URL: built by the card vs passed in by the parent. For the target: whole card vs name only as the link.
- **Decision & justification:** Card builds its own link; whole card is the link — both chosen in code, reasons not yet given. `<Link>` reason (from the previous entry) still owed.
- **Concepts explained:** `to` as an object (`pathname` + `search`) swaps the path and keeps the query — the mirror of `Pagination`, which keeps the path and swaps the query.
- **TODO:** Whole-card link's accessible name repeats the name (image `alt` + heading); close link position differs between the two error states; focus after open/close; detail opens above the list on mobile; loading indicator (last Feature 4 item); `u` flag; `pnpm format:fix`.

## 2026-12-18 — Status check (review)

- **Did:** Student committed and pushed `a32a3f7` (details panel, card link, close link). Coach ran all checks on the branch: lint clean (the `u` flag was added, no warnings), format clean, tsc clean, build OK, 1 unit test passing; coverage 27.63% statements (threshold 80%).
- **Options considered:** n/a — status review.
- **Decision & justification:** n/a — no new decision this step.
- **Concepts explained:** —
- **TODO:** Loading indicator for details (last Feature 4 item); testing-strategy decision and unit tests (coverage); E2E scope; catalog/root error UI; image `alt` duplication; search input `key` + trimming. Reasons still owed: `<Link>` on cards, card builds its own URL, whole-card link, `useMatch`, missing character as an error, `CharacterDetails` location.

## 2026-12-18 — Loading indicators

- **Did:** Decided how loading is shown. No code yet.
- **Options considered:** One global indicator (e.g. in `RootLayout`) vs contextual indicators (detail panel vs list) driven by `useNavigation()`; criteria: the task's "loading indicator while details load", telling detail loading from list loading, initial page load, accessibility of the pending state. Reading: React Router `useNavigation`, `HydrateFallback`.
- **Decision & justification:** Contextual indicators with `useNavigation()` — "Contextual loading provides more precise feedback about which part of the interface is loading and allows users to continue viewing the catalog while character details are being fetched."
- **Concepts explained:** `navigation.state` is `'loading'` for link clicks and GET `<Form>` submits (`'submitting'` is only for non-GET); `navigation.location` is where the app is going; on the very first load `useNavigation()` stays `'idle'` — that phase is covered by `HydrateFallback`; parent loaders re-run when the search params change, so paging with a detail open also re-runs the detail loader (`shouldRevalidate` can prevent that).
- **TODO:** Decide how to detect "detail is loading" vs "list is loading" from `navigation.location`; first-load fallback; `aria-busy` / `role="status"`.

## 2026-12-18 — Loading indicators (review)

- **Did:** Student added `LoadingSpinner` (`message` prop, `role="status"`, decorative circle `aria-hidden`, `prefers-reduced-motion` respected) and contextual loading in `CatalogPage` via `useNavigation()` + `useLocation()` + `matchPath`: `isDetailsLoading` when heading to `/character/:id`; `isCatalogLoading` when heading to the catalog and the query changes (or the path stays the same); the detail panel opens with a spinner while details load, the list stays visible with its own spinner. Coach review: tsc clean, tests pass; **lint fails** (`jsx-a11y/prefer-tag-over-role`: use `<output>` instead of `role="status"`) and warns `max-lines-per-function` for `CatalogPage` (66 > 50); `pnpm format` fails on `CatalogPage.tsx`.
- **Options considered:** n/a — implementation of the logged contextual-loading decision.
- **Decision & justification:** Conditions traced by the coach against open card, switch card, next page (with and without detail), search, close, About — all behave as intended.
- **Concepts explained:** The `isQueryChanged` rule mirrors React Router's default revalidation (parent loaders re-run when search params change); `<output>` carries the implicit `status` role.
- **TODO:** Fix the lint error; extract the loading logic out of `CatalogPage` (pure function or custom hook — also unit-testable); first-load `HydrateFallback`; `'/character/:id'` pattern repeated in 3 places; no close control while details load; `pnpm format:fix`.

## 2026-12-18 — First-load fallback

- **Did:** Decided what renders while loaders run on the very first page load (when `useNavigation()` is still `'idle'`). No code yet.
- **Options considered:** `HydrateFallback` on the root route (whole app replaced) vs on the catalog route (layout + nav render, catalog area shows the fallback) vs none (blank page + React Router warning); new fallback UI vs reusing `LoadingSpinner`. Criteria: what stays visible on a deep link, consistency with contextual loading, duplicated UI. Reading: `HydrateFallback` on the React Router Route API page.
- **Decision & justification:** Catalog-level `HydrateFallback` reusing `LoadingSpinner` — "This approach preserves the application layout and navigation during initial data loading, follows the contextual loading strategy, and avoids duplicating loading UI."
- **Concepts explained:** On first load React Router renders routes without pending loaders (`RootLayout`) and shows the `HydrateFallback` of the highest route whose loader is still running; a deep link to `/character/:id` waits for both loaders under the catalog's fallback.
- **TODO:** Implement; note that `SearchForm` and the heading live inside `CatalogPage`, so they are hidden during the fallback.

## 2026-12-18 — Loader placement revised

- **Did:** Student started moving loaders out of the page/component files into `src/loaders/` (`catalogLoader.ts` created) and moving components into per-component folders. Work in progress, not reviewed yet.
- **Options considered:** Keep loaders in the page files (earlier decision, "keep related logic together") vs separate loader modules. Criteria: file size / `max-lines-per-function`, fast refresh (non-component exports in component files), testing loaders without rendering, cohesion of a route's code.
- **Decision & justification:** Separate loader modules — supersedes the 2026-12-15 "Loader file placement" decision: "Separating route data loading from UI rendering reduces component file size, improves readability, follows the Separation of Concerns principle, and makes loader logic easier to test independently."
- **Concepts explained:** —
- **TODO:** Finish the move (`characterLoader`, router imports); folder name typo `src/components/Pgination/`; then review together with the loading fixes.

## 2026-12-18 — Restructure, loading fixes & first-load fallback (review)

- **Did:** Student moved `catalogLoader` to `src/loaders/catalogLoader.ts` (page imports only its type), extracted the loading conditions into `src/hooks/useCatalogNavigation.tsx`, moved components into per-component folders, switched `LoadingSpinner` to `<output>`, and added `CatalogFallback` (heading + reused `LoadingSpinner`) as the catalog route's `HydrateFallback`. Coach review: lint clean (no warnings — `max-lines-per-function` resolved), format clean, tsc clean, build OK, 1 test passing.
- **Options considered:** n/a — implementation of the logged loader-placement, contextual-loading and first-load decisions.
- **Decision & justification:** Fallback shows the catalog heading as well as the spinner — chosen in code.
- **Concepts explained:** `<output>` has the implicit `status` role; `import type` keeps the loader out of the page's runtime imports.
- **TODO:** `characterLoader` still lives in `CharacterDetails.tsx` (inconsistent with the revised placement); folder typo `Pgination/`; hook file has no JSX (`.ts`); `CatalogFallback` duplicates the heading and imports page CSS from `components/`; `'/character/:id'` in 3 places; stage moves with `git add -A` so git records renames. Feature 4 complete once committed.

## 2026-12-19 — Testing strategy (in progress)

- **Did:** Started the unit-testing strategy decision. Student wrote the first level: API layer and both loaders tested as plain functions with a stubbed `fetch` (34 tests, `src/tests/`); moved `characterLoader` to `src/loaders/`, renamed `Pagination/`, hook to `.ts`; moved pages into per-page folders (fixed imports, letter case, format). Then RTL tests for `LoadingSpinner`, `AboutPage`, `NotFoundPage` (in `MemoryRouter`) — 43 tests, coverage 79.12% lines (threshold 80%; `Pagination` and `CharacterDetails` still at 0%).
- **Options considered:** How routes are rendered in tests: full `<App />` vs `createMemoryRouter` per test vs `createRoutesStub`; what is tested at which level (loaders as plain functions, pure helpers, components with RTL); network mocking: mock `fetch` vs mock the `src/api/` module; test file location: co-located vs a separate directory. Criteria: per-test start URL, isolating one route, setup cost, how much real code each test exercises (coverage), readability. Reading: `docs/README.md` (Vitest / RTL), React Router `createMemoryRouter`, `createRoutesStub`.
- **Decision & justification:** Balanced, multi-level strategy — "I want to detect different types of bugs at different testing levels." Mock `fetch` — "I want to test the actual API logic without making real network requests." Separate test directory — "I find it easier to organize and maintain tests in a dedicated directory." Route-rendering approach (a/b/c) not chosen yet.
- **Concepts explained:** —
- **TODO:** Fill in which code is tested at which level; pick the route-rendering approach; confirm the test directory is matched by Vitest's `include` (`src/**/*.{test,spec}.{ts,tsx}`).

## 2026-12-20 — E2E network: real API

- **Did:** Chose how E2E specs talk to the network. Student wrote `e2e/pagination.spec.ts` (next → page 2 → previous, asserts URL, "Page X of", Previous hidden on page 1, first card changes) — passes against the build.
- **Options considered:** Real Rick & Morty API vs mocked network in Playwright (`page.route` fixtures). Criteria: what each test proves (whole stack vs UI alone), flakiness (network, rate limits, data changes), determinism of assertions, setup cost. Reading: Playwright docs — Intro, Locators, Mock APIs (via `docs/README.md`). Spec structure: inline, confirmed (see 2026-12-14).
- **Decision & justification:** Real API, inline specs — "simplicity of tests and verifying the real interaction with the API."
- **Concepts explained:** With a live API, assertions should depend on stable facts (URL, roles, headings, "Page X of Y" shape, a known character such as id 1) rather than exact counts or list order; `retries` in `playwright.config.ts` only applies in CI.
- **TODO:** E2E scope — which journeys and one user-visible assertion each; student writes the specs in `e2e/`.

## 2026-12-21 — E2E network revised: hybrid (supersedes 2026-12-20)

- **Did:** Revised the E2E network decision after real-API runs failed for network reasons. Student wrote four journey specs (pagination, details open/close, search, 404 + home link), all still against the real API; `e2e/mockApi.ts` created empty. Run on 2026-12-21: 4 passed, `search.spec.ts` failed on `Failed to fetch` — the app showed React Router's default "Unexpected Application Error!" screen (no catalog/root error UI).
- **Options considered:** Real API only (previous choice) vs mocked network only (`page.route` fixtures) vs hybrid — mocked journeys plus a separate real-API smoke test. Criteria: determinism (does a failure mean the app is broken?), what each test proves (UI behaviour vs integration with the external API), fixture maintenance cost, keeping the specs readable inline. Reading: Playwright docs — Mock APIs, `page.route` / `route.fulfill`, test tags / `--grep`.
- **Decision & justification:** Hybrid API testing, inline specs — "Repeated network failures caused E2E tests to fail independently of application functionality. Mocked API responses provide deterministic user-journey testing, while a separate real API smoke test preserves external integration verification."
- **Concepts explained:** `page.route` intercepts the browser's requests, including cross-origin ones to the API host; the glob decides which requests are caught (list vs detail); `route.fulfill` must reproduce the API's real contract, including 404 for empty search and the out-of-range double request; an unmatched request still goes to the real network.
- **TODO:** Decide where fixtures live and how they are typed; how the smoke test is separated (own file, tag, or project); which journeys are mocked (E2E scope table still owed); update `pagination.spec.ts` to the chosen approach.

## 2026-12-21 — E2E mocks implemented

- **Did:** Student wrote `e2e/mockApi.ts`: one `page.route` regex for list + detail; 4 typed fixture characters, page size 2, name filtering; reproduces the API contract (404 for empty search, 404 for out-of-range so the app's page-1 refetch works, 404 for unknown id). All four journey specs call it in `beforeEach`; `example.spec.ts` stays unmocked. Suite: 5 passed (2.3 s). `src/tests/components/Pagination.test.tsx` exists empty (lint fails).
- **Options considered:** See 2026-12-21 hybrid entry — fixture location/typing, smoke-test separation (file / tag / project), per-test vs shared mock setup.
- **Decision & justification:** Chosen in code, justification owed — fixtures inline in `e2e/mockApi.ts`, typed with `src/types/Character`; shared setup via `beforeEach`; smoke test = unmocked `example.spec.ts` (not labelled or separately runnable yet).
- **Concepts explained:** `e2e/` is outside `tsconfig` `include`, and Playwright strips types without checking them, so the fixture's `Character` type is not enforced by `pnpm build`/CI; with controlled data, assertions can be exact.
- **TODO:** Justify the three choices; label/separate the smoke test; tighten assertions to fixture values; remove the `requestfailed` debug listener; decide the catalog/root error UI; E2E scope table; route-rendering pick for unit tests; fill or remove `Pagination.test.tsx`.

## 2026-12-21 — Full project review

- **Did:** Reviewed the whole project against `docs/TASK.md`. Since last entry the student added unit tests for `Pagination` (`MemoryRouter`) and `CharacterDetails` (`createMemoryRouter` with a stub loader) and `public/_redirects` for Netlify SPA fallback. Checks: lint clean, format clean, `tsc` clean, 45 unit tests pass, coverage 90.1% statements / 73.5% branches (thresholds met), 5 E2E pass.
- **Options considered:** —
- **Decision & justification:** Route rendering in unit tests — chosen in code (both `MemoryRouter` for link-only components and `createMemoryRouter` for components needing loader data), justification owed.
- **Concepts explained:** Uncaught loader errors fall through to React Router's default error screen; an uncontrolled input's `defaultValue` applies only on mount, so it does not follow Back/Forward; image `alt` repeating a visible heading is read twice inside a link.
- **TODO:** Catalog/root error UI (decision first); SearchForm Back/Forward sync and trimming; routing-level unit test (unknown URL → 404, detail beside list) — note `App.test.tsx` mocks the API module, not `fetch`, contrary to the testing decision; `CharacterDetailsErrorBoundary` untested; Pagination last-page case; duplicate image `alt`; stale `App.tsx` comment; `requestfailed` debug listener in `search.spec.ts`; tighten E2E assertions and label the smoke test; deploy URL not yet confirmed.

### Decision points — status at 2026-12-21

- Router choice — decided (React Router), justified.
- Data vs declarative mode — decided (data), justified.
- URL as source of truth — decided (hybrid `/character/:id?page&search`), justified.
- Testing strategy — multi-level, mock `fetch`, separate directory: justified. Route-rendering approach: chosen in code, justification owed.
- E2E scope — journeys implemented (pagination, details, search, 404); scope table with per-journey assertion not yet given by student: justification owed.
- E2E structure — inline specs, justified; network hybrid, justified; fixture location, shared `beforeEach`, smoke-test choice: chosen in code, justification owed.
- Catalog/root error handling — Unresolved (not student's call yet) — raised in review, not yet decided.
