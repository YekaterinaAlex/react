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
