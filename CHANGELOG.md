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
