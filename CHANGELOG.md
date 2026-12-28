# Decision log — Mini-shop (Task 3)

## 2026-12-22 — State library choice

- **Did:** Chose the global state library. No code written yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, how each gives selective subscriptions (partial updates), immutability model, persistence middleware/tooling, how the store is tested and reset between tests. Noted that the choice pairs with the query library in Task 4 (Redux Toolkit → RTK Query, Zustand → TanStack Query). Reading: `docs/state-management.md` → _Theory_, _Questions to weigh_.
- **Decision & justification:** Redux Toolkit — "because I want to learn how it works."
- **Concepts explained:** —
- **TODO:** Next decision: store shape / slices (products vs cart, cart item shape, derived values).

## 2026-12-22 — Product data source

- **Did:** Chose where product data comes from. No code written yet.
- **Options considered:** FakeStore API vs a local `products.json` (both allowed by the task). Criteria: where the learning focus goes (fetching/loading/error states vs store logic), determinism for tests and E2E, Task 4 bringing in a query library for server data.
- **Decision & justification:** Local JSON — "I want to focus on learning state management."
- **Concepts explained:** —
- **TODO:** With no network, the E2E question "stub the API vs hit it" largely goes away; revisit when planning E2E.

## 2026-12-22 — Store shape: number of slices

- **Did:** Chose the high-level store structure. No code written yet.
- **Options considered:** One slice vs separate slices (e.g. products + cart). Criteria: server data vs client state, what actually changes at runtime, what selectors components need. Reading: `docs/state-management.md` → Redux Toolkit (`createSlice`, selectors).
- **Decision & justification:** A single slice — "I want to keep the architecture simple while learning Redux Toolkit."
- **Concepts explained:** —
- **Contents (follow-up, same day):** One `shopSlice` holding both `products` and `cart` — "I want to keep the architecture simple while learning Redux Toolkit."
- **TODO:** Still open, part of the same decision: cart item shape (`{ id, quantity }` vs product copy), what's derived vs stored (count, total). Student still owes an explanation of how `useSelector` gives partial updates.

## 2026-12-22 — Review: product data, images, types

- **Did:** Student added `src/data/product.json` (12 products), `public/images/*.png` (12 images), `src/types/Product.ts` (`Product`, `CartItem`), and an empty `src/store/shopSlice.ts`. Reviewed together; no code changed by the AI.
- **Options considered:** —
- **Decision & justification:** Cart item shape: `CartItem { productId, quantity }` (reference to product, not a copy) — "to avoid data duplication and keep localStorage smaller. Product information, including the price, comes from the product catalog."
- **Concepts explained:** Review points raised: absolute `/images/...` paths vs Vite `base` when deploying to a sub-path; typing the JSON import against `Product[]`; float prices and how totals are displayed; image file sizes (~200 KB each); file/folder naming consistency.
- **TODO:** Student's one-line reason for the `CartItem` shape; derived vs stored (count, total); `useSelector` explanation.

## 2026-12-22 — Concept check: how `useSelector` gives partial updates

- **Did:** Student explained selective subscriptions in their own words. No code written.
- **Options considered:** —
- **Decision & justification:** Student's explanation: "useSelector compares the previous and current selected values using strict equality (===) by default. When the cart changes, the products array keeps the same reference. Therefore, a component that only selects products does not re-render because of that store update."
- **Concepts explained:** Immer structural sharing (untouched parts of state keep their references); the pitfall of selectors that return a new array/object on every call (re-render on every store update); `createSelector` (memoized selectors) as the tool for derived arrays/objects.
- **TODO:** Derived vs stored decision (item count, total, cart rows joined with products); then the `ShopState` type.

## 2026-12-25 — Derived vs stored cart values

- **Did:** Decided where the item count, total price and cart rows come from. No code written yet.
- **Options considered:** Store them in state vs derive them all with selectors vs a mix. Criteria: which actions would have to keep stored values in sync, what gets saved to `localStorage`, cost of recalculating, which values are plain numbers and which are new arrays. Reading: "Choosing the State Structure" (react.dev) and React Redux Hooks, both linked in `docs/state-management.md`.
- **Decision & justification:** Derive all three using selectors — "to avoid data duplication."
- **Concepts explained:** —
- **TODO:** Write `ShopState` and the initial state in `src/store/shopSlice.ts` (the empty file mentioned on 2026-12-22 is not in the repo, so it needs to be recreated). Then decide reducer behavior: adding an existing product, quantity reaching 0 or invalid, action payloads.

## 2026-12-25 — Shop slice: state, initial state, reducers

- **Did:** Student wrote `src/store/shopSlice.ts` (typed initial state plus `addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`) and added `ShopState` to `src/types/Product.ts`. Reviewed together; no code changed by the AI. Type check and lint pass; `pnpm format` reports `shopSlice.ts`.
- **Options considered:** Open questions given before the reducers: adding a product already in the cart, quantity reaching 0 or invalid, smallest payload per action. Reading: Redux Essentials (`createSlice`).
- **Decision & justification:** As implemented by the student: adding an existing product increases its quantity by 1; decreasing from 1 removes the item; quantity changes in steps of 1; every action's payload is the product id. Unresolved — reasons asked for in review, awaiting the student's answer.
- **Concepts explained:** —
- **TODO:** Student's reasons for the behavior above; explain why mutation-style code is safe in `createSlice`; overlap between `addToCart` and `increaseQuantity`; ids missing from the catalog; run the formatter. Then selectors.

## 2026-12-25 — Selectors, store, typed hooks, Provider

- **Did:** Student wrote `src/store/selectors.ts` (products, cart, total quantity, total price, memoized cart rows), `src/store/store.ts`, `src/store/hooks.ts`, and wrapped `<App />` in `Provider`. Reviewed together; no code changed by the AI. Type check, lint, format and the smoke test pass.
- **Options considered:** Asked beforehand whether the count for 2 bears and 1 fox should be 2 or 3; asked where ids missing from the catalog should be handled (reducer, selectors or neither).
- **Decision & justification:** As implemented by the student: the count is the sum of quantities; price and rows skip ids missing from the catalog; only cart rows use `createSelector`. Unresolved — reasons asked for in review, awaiting the student's answer.
- **Concepts explained:** —
- **TODO:** Total quantity still counts ids that price and rows skip. Still owed: reasons for the reducer behavior and `addToCart`/`increaseQuantity` overlap, and why mutation-style code is safe in `createSlice`. Next: component plan, then the router decision.

## 2026-12-27 — UI: header, product list, cart, summary

- **Did:** Student wrote `Header`, `ProductList`, `ProductCard`, `Cart`, `CartItem`, `CartSummary` with their CSS and composed them in `App.tsx`. Reviewed together; no code changed by the AI. Type check and lint pass. `pnpm format` reports `CartItem.tsx`, and the smoke test in `src/App.test.tsx` fails because it renders `<App />` without a `Provider`.
- **Options considered:** Asked for a component sketch first: which selector or action each component uses, and which should not re-render when an item is added.
- **Decision & justification:** As implemented by the student: components read the store directly through narrow selectors; prices are rounded only at display (`toFixed(2)`). Declined by student — chosen in code, but no reasons given. Justification still owed, also for the 2026-12-25 reducer and selector behavior (asked in two reviews, not answered yet).
- **Concepts explained:** Why file name case in imports matters on Linux but not on macOS by default.
- **TODO:** Fix the `ProductList.css` / `productList.css` mismatch, the formatting and the smoke tests; check which cart items re-render when one quantity changes; settle ids missing from the catalog. Next decision: router.

## 2026-12-27 — Cart persistence approach

- **Did:** Chose how the cart is saved to `localStorage`.
- **Options considered:** Persistence middleware or a store subscription vs a custom hook syncing to `localStorage`. Criteria: where the sync logic lives, rehydration on load, testability. Reading: `docs/state-management.md` (Redux Toolkit).
- **Decision & justification:** `store.subscribe()` — "because it keeps storage logic independent of React components and synchronizes localStorage with the Redux cart state."
- **Concepts explained:** —
- **TODO:** Decide how the saved cart is loaded and validated on startup (including ids missing from the catalog), and how tests start with a clean store. Router decision still open.

## 2026-12-27 — Context vs store: theme and cart

- **Did:** Chose where the theme and the cart live. This is also the written rationale for Feature 6.
- **Options considered:** Context vs store for each. Criteria: how often the value changes, how many components read it, and that Context has no selective subscription. Reading: `docs/context-api.md` → _Understanding Context API_.
- **Decision & justification:** Theme in Context, cart in Redux Toolkit — "I chose Context API for the theme because it is a shared UI preference that changes infrequently. I use Redux Toolkit for the cart because it requires frequent updates and selective subscriptions."
- **Concepts explained:** —
- **TODO:** Student to explain what would re-render if the cart lived in a Context value. Theme details still to decide: initial theme, whether it is saved, context value shape. Router decision still open.

## 2026-12-27 — Theme: provider, switch, dark colors

- **Did:** Student wrote `ThemeContext`, `ThemeProvider`, `useTheme` and `ThemeToggle` (in the header), defined light and dark CSS variables in `App.css`, and updated `App.test.tsx`. Reviewed together; no code changed by the AI.
- **Options considered:** Switch label: current theme vs what the click does. Initial theme: always light vs system setting vs saved choice. Criteria: user expectations, amount of code, how to test it.
- **Decision & justification:** As implemented by the student: a constant "Dark mode" label with `aria-pressed`; the app always starts light. Unresolved — reasons for the switch label and the initial theme asked for in review, awaiting the student's answer.
- **Concepts explained:** Text contrast (WCAG AA 4.5:1) and why fixed colors break when the theme changes.
- **TODO:** Fix the quantity button hover color in dark mode; confirm the initial and reload theme; validate the loaded cart (ids missing from the catalog, duplicates); update the E2E heading. Router decision still open.

## 2026-12-27 — Routes: Shop and Cart

- **Did:** Chose the app's pages. No routing code written yet.
- **Options considered:** React Router vs TanStack Router vs no router. Criteria: what "persists across navigation" requires, setup cost, what the student already knows, which pages exist, where the cart must sit to stay visible. Reading: `docs/router.md`.
- **Decision & justification:** Separate Shop and Cart routes — "to provide clear navigation while keeping the cart state and its summary available across the application."
- **Concepts explained:** —
- **TODO:** Student still to name the router library. Decide where the cart summary sits so it shows on both routes, and the deployment target (affects the base path and reloading `/cart`). Theme switch lost its accessible name when its text was removed; quantity button hover color in dark mode still open.

## 2026-12-27 — Router setup and shared layout

- **Did:** Student installed `react-router`, added `BrowserRouter` in `main.tsx` and routes for `/` and `/cart` in `App.tsx`, kept `Header` outside the routes with `NavLink`s and the item count and total, and used `MemoryRouter` in the unit test. Reviewed together; no code changed by the AI. Type check, lint and the unit test pass; `pnpm format` reports `App.test.tsx` and `main.tsx`.
- **Options considered:** React Router vs TanStack Router vs no router (criteria and reading in the routes entry above). Where the summary sits so it shows on both routes.
- **Decision & justification:** React Router, with the summary in the header. Declined by student — chosen in code, but no reason given for the library after being asked. Justification still owed.
- **Concepts explained:** A layout outside `Routes` stays mounted while the matched route is swapped.
- **TODO:** Accessible name for the theme switch; a route for unknown URLs; deployment target (base path, reloading `/cart`); quantity button hover color in dark mode; loaded cart validation; E2E heading. Next decision: testing strategy.

## 2026-12-27 — Unit tests: store and components

- **Did:** Student wrote unit tests for the reducers, selectors, `ProductCard` and `Cart` (22 tests, all passing). Reviewed together; no test code written by the AI. Type check, lint and format pass; reported statement coverage is 92.13%.
- **Options considered:** Asked which parts to test directly and which through components (reducers, selectors, `cartStorage`, theme). Criteria: which bugs each test would catch, whether it survives a refactor. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** As implemented by the student: reducers and selectors tested directly, UI through components with a real store created per test. Declined by student — chosen in code, but the testing plan and reasons asked for were not given. Justification still owed.
- **Concepts explained:** Coverage only counts files that the tests load, so an untested file can be missing from the report.
- **TODO:** Tests for the theme context (required by the task), `cartStorage` and routes; total quantity for ids missing from the catalog; theme switch accessible name; quantity button hover color in dark mode; unknown URLs; deployment target. Next decision: E2E scope and structure.

## 2026-12-27 — E2E tests: cart journeys

- **Did:** Student wrote `e2e/cart.spec.ts` (add to cart and keep it across navigation; change quantity down to an empty cart) and updated the heading in `e2e/example.spec.ts`. Reviewed together; no test code written by the AI. All 3 E2E tests pass against the built app; 22 unit tests, type check, lint and format pass.
- **Options considered:** Journeys: add to cart, change quantity, cart persists across navigation, theme toggle, optionally reload. Structure: page-object helper vs locators in each spec. Criteria: repetition, readability, number of specs. Reading: `docs/README.md` → Playwright links.
- **Decision & justification:** As implemented by the student: role-based locators directly in each spec. Declined by student — chosen in code, but no reason given after being asked. Justification still owed.
- **Concepts explained:** —
- **TODO:** E2E for theme toggle (required by the task) and reload; unit tests for the theme context and `cartStorage`; theme switch accessible name; quantity button hover color in dark mode; total quantity for ids missing from the catalog; unknown URLs; deployment target.
