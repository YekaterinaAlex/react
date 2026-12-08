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

## 2026-12-07 — Forecast fetch (`getWeather` in `src/api.ts`)

- **Did:** Student added `getWeather(latitude, longitude, signal?)`. It requests `current=temperature_2m,weather_code` with no `temperature_unit`, so it gets Celsius by default, matching the logged units decision. It also takes an optional `signal`, matching the `AbortController` decision. Reviewed; no code changed by AI.
- **Options considered:** No new decision point. Open questions raised: where the API → `SavedLocation.weather` mapping lives (in `api.ts` vs in the state update logic); whether to extract the repeated fetch/`ok`-check/`json` steps into a helper.
- **Decision & justification:** Map API responses to the app's shape inside `api.ts`. In the student's words: "весь код, который знает про Open-Meteo, в одном файле. Если API поменяется, правлю только api.ts" (all Open-Meteo-aware code lives in one file; if the API changes, only `api.ts` needs editing). The helper-extraction question is still unanswered (Unresolved, not yet discussed).
- **Concepts explained:** Returning the raw API shape couples the rest of the app to API field names; mapping at the boundary is one way to contain that.
- **TODO:** Student implements the mapping. Check whether the API response types in `types.ts` fit the "one file" rule. Decide where `fetchedAt` comes from and how to test it. Decide where `weather_code` gets turned into a label/icon.
- **Skills used:** /review

## 2026-12-07 — Geocoding result selection (`count=1` in `findCity`)

- **Did:** No code change; `findCity` keeps `count=1`.
- **Options considered:** take the first geocoding match (`count=1`) vs return several matches and let the user pick. Criteria: what the search feature in `docs/TASK.md` requires; ambiguous city names (Paris FR / Paris TX); impact on the function's return type and UI. Reading: `docs/TASK.md` → Feature 2/3.
- **Decision & justification:** Keep the first match. In the student's words: "задание не требует выбирать из списка" (the task doesn't require choosing from a list). Checked: Features 2–3 don't require it.
- **Concepts explained:** —
- **TODO:** Be ready to defend the always-°C approach against Feature 3's wording "fetch … in the selected units". Make the error messages (`City not found`, `HTTP error: N`) human-readable, as Feature 3 requires. Input validation and whether `signal` is required are still open.

## 2026-12-07 — Search form (`src/components/SearchBar.tsx`)

- **Did:** Student wrote `SearchBar`: a controlled city input (`useState`, as Feature 2 requires) and a `metric`/`imperial` radio group in a `fieldset`. On submit it calls `onSearch(city, units)`. Reviewed; no code changed by AI. Type-check and lint are clean; Oxfmt reports formatting issues.
- **Options considered:** No gated decision; the controlled input is fixed by the spec. Open questions raised: where empty/whitespace input is rejected; whether the form knows about loading (to prevent duplicate submits); whether the input clears after a search.
- **Decision & justification:** Input validation lives in `SearchBar`, and the value is trimmed with `trim()`. In the student's words: "пользователь сразу видит сообщение прямо под полем" (the user immediately sees the message right under the field). The loading/disabled and clear-after-search questions are still open (Unresolved, not yet answered).
- **Concepts explained:** Labels make inputs reachable by accessible-name queries in tests.
- **TODO:** Decide on loading/disabled state. Resolve the Oxlint `max-lines-per-function` warning (58 > 50).
- **Follow-up (same day):** Student implemented it. The input is trimmed, an empty value sets an error and is not submitted, the error is cleared on typing, and it renders as `<p role="alert">`. The trimmed value is passed to `onSearch`. Formatting is clean. Re-reviewed; no code changed by AI.

## 2026-12-07 — Splitting `SearchBar` (`UnitsSelector`)

- **Did:** Nothing implemented yet; student will extract the units radio group into its own component.
- **Options considered:** Prompted by the Oxlint `max-lines-per-function` warning in `SearchBar` (58 > 50). Criteria: does a piece have its own clear responsibility and props; is it easier to test on its own; does splitting turn into artificial fragmentation just to satisfy the linter. Reading: `docs/TASK.md` (component decomposition), react.dev "Thinking in React".
- **Decision & justification:** Extract a `UnitsSelector` component. In the student's words: "это кусок с одной понятной задачей — «выбрать единицы»" (it's a piece with one clear job: picking units).
- **Concepts explained:** —
- **TODO:** Decide where the units state lives after the split (controlled by `SearchBar` via props vs internal); confirm `pnpm lint` is clean afterwards.
- **Skills used:** /review
- **Skills used:** /review
