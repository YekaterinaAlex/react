# Decision log — Weather Dashboard (Task 1)

## 2026-12-07 — Data types review & temperature units strategy

- **Did:** Student wrote `src/types.ts` (API response types, `Units`, `Status`, `SavedLocation` per spec). Reviewed it; no code changed by AI.
- **Options considered:** (a) request temperature from the API in the user's selected unit (`temperature_unit` param) vs (b) always request Celsius, store in `tempC`, convert at display time. Criteria: what number ends up in `tempC`, whether a unit change needs a new request.
- **Decision & justification:** Always request Celsius, store in `tempC`, convert to °F only when displaying — "при смене единиц не нужен новый запрос" (switching units doesn't need a new request).
- **Concepts explained:** `useEffect` cleanup (runs before the effect re-runs and on unmount; abort vs ignore stale responses), student explained it back correctly. API response types are compile-time promises, not runtime checks (`res.json()` is untyped; optional fields like `country`). The fixed `SavedLocation` shape allows inconsistent status/weather/error combinations, so the update logic has to keep it consistent.
- **TODO:** Revisit whether `GeoResult.country` should be optional; decide the source of `SavedLocation.id`; `useState` vs `useReducer` decision for the collection is still open; bonus question on the `Countdown` example (stacked intervals) is still unanswered.
- **Skills used:** /explain, /review

## 2026-12-07 — Saved-locations state tool (`useState` vs `useReducer`)

- **Did:** Nothing implemented; student moved on to `src/api.ts`.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection + per-item fetch lifecycle. Criteria: consistency of `status`/`weather`/`error` across add/remove/refetch; how `idle → loading → success/error` is expressed; unit-testing the update logic in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`).
- **Decision & justification:** Deferred by student — revisit when building the saved-locations list.
- **Concepts explained:** —
- **TODO:** Make and log this decision before implementing the collection state.

## 2026-12-07 — Stale-request handling in fetch layer (`src/api.ts`)

- **Did:** Student wrote `findCity` in `src/api.ts`, then added an optional `signal?: AbortSignal` parameter passed to `fetch`, and added braces to the `if`. Reviewed twice; no code changed by AI.
- **Options considered:** abort the request (`AbortController` / `signal`) vs ignore stale responses (flag in effect cleanup). Criteria: whether redundant requests hit the network; distinguishing an abort from a real error; added complexity in the function and its tests. Reading: `docs/hooks.md` → Basic Hooks → Using the Effect Hook ("Fetching data with Effects"), MDN AbortController.
- **Decision & justification:** Abort via `AbortController` — "хочу научиться AbortController — это пригодится дальше в курсе" (want to learn AbortController, it'll be useful later in the course).
- **Concepts explained:** Async errors bypass Error Boundaries, so the caller must catch them. An aborted `fetch` rejects with an `AbortError`, which has to be told apart from real failures. The signal also covers reading the response body.
- **TODO:** Handle `AbortError` at the call site (effect); decide on `count=1` vs letting the user pick a city; decide where input is validated; decide whether `signal` should be required.
- **Skills used:** /review
