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
