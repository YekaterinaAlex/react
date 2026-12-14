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
- **Follow-up (2026-12-08):** Student implemented `UnitsSelector` as a controlled component (`value` + `onChange` props, typed with `Units`). `SearchBar` keeps the `units` state. `pnpm lint` is now clean. The student hasn't yet stated a reason for keeping the state in `SearchBar`: Declined — justification owed.

## 2026-12-08 — Search fetch hook (`useWeatherSearch`) + results area in `App.tsx`

- **Did:** Student wrote `src/hooks/useWeatherSearch.ts`. `search()` stores a `query` object and sets loading. A `useEffect` keyed on `query` creates an `AbortController`, calls `findCity` → `getWeather` with the signal, ignores `AbortError`, and aborts in cleanup. `App.tsx` renders loading, error and result. `getWeather` now maps to `CachedWeather` inside `api.ts` (per the logged mapping decision); `GeoResult.country` is now optional. Reviewed; no code changed by AI. Type-check, lint and format are clean.
- **Options considered:** Custom-hook boundary (extract the search-fetch logic into a hook vs keep it inline in `App`). Criteria: reusability, testability (`renderHook`), keeping `App` readable. Reading: `docs/hooks.md` → Custom Hooks. The student wrote the hook before this decision point was discussed.
- **Decision & justification:** Extract the search-fetch logic into `useWeatherSearch`. In the student's words (given 2026-12-08, after implementation): "App стал коротким и понятным: в нём остались только форма и результаты" (App became short and clear: only the form and results remain). The question wasn't asked before implementation; that was the coach's miss.
- **Concepts explained:** Review findings: (1) stale `place`/`weather` stay on screen next to a new error or while loading; (2) the selected units are ignored at display time (always `°C`), so the logged display-time conversion isn't implemented yet; (3) raw messages like `HTTP error: 500` / `Failed to fetch` reach the user, but Feature 3 asks for human-readable errors; (4) the hook depends on the API type `GeoResult`, which is in tension with the student's "all Open-Meteo code in one file" rule.
- **TODO:** Fix the stale-result display; implement °C→°F conversion at display; make the error messages human-readable; pass `loading` to `SearchBar` (duplicate submits); remove the unused `query` from the return value or use it.
- **Skills used:** /review
- **Follow-up (2026-12-08):** The student fixed the stale-result display (`search()` now clears `place` and `weather`) and passes `loading` to `SearchBar` as `isLoading`, which disables the Search button during a request. They also added form styles in `App.css`. Re-reviewed; no code changed by AI. Type-check and lint are clean; Oxfmt fails on `App.css` and `useWeatherSearch.ts`, apparently because the editor's formatter disagrees with Oxfmt (trailing commas, `font-family`). Still open: °F display, human-readable errors, `GeoResult` in the hook, unused `query`, justification for `UnitsSelector` state placement.

## 2026-12-08 — Results card, unit conversion, readable errors

- **Did:** Student added `src/components/WeatherCard.tsx`, which shows city, optional country, temperature in the selected units, and a weather description. They added `src/utils.ts` with pure `toFahrenheit` (rounded) and `describeWeather` (WMO code → label, falling back to `Unknown`). `App` passes `query.units` to the card. This implements the logged display-time conversion decision. In commit `0076073`, `api.ts` now throws "Weather service is unavailable…" on non-OK responses, and the hook maps `TypeError` to "No internet connection…". Re-reviewed; no code changed by AI. Type-check, lint and format are clean.
- **Options considered:** No new gated decision. Review findings: °C is shown unrounded while °F is rounded; `err instanceof TypeError` also catches programming/data errors (e.g. reading a field of `undefined`) and reports them as "no internet"; `WeatherCard` still depends on the API type `GeoResult`. Open question: does the WMO code table count as "Open-Meteo knowledge" under the student's one-file rule?
- **Decision & justification:** Detect network errors in `api.ts` by wrapping only the `fetch` call in `try/catch`. In the student's words: "только в этом месте точно известно, что упал именно запрос" (only there is it certain that the request itself failed). The rounding and WMO-table questions are still open (Unresolved, not yet answered).
- **Concepts explained:** `fetch` signals a network failure with a `TypeError`, but so does a JS runtime error like reading a property of `undefined`, so `instanceof TypeError` alone can't tell them apart.
- **TODO:** Make rounding consistent. Narrow the network-error detection. No tests exist yet: the testing-strategy decision (what to test, how to mock the network) is the next gated decision. The `UnitsSelector` state-placement justification is still owed.
- **Skills used:** /review
- **Follow-up (2026-12-08, uncommitted):** Student wrapped only `fetch` in `try/catch` in both API functions. `AbortError` is rethrown unchanged; every other failure becomes "No internet connection…". The broad `TypeError` branch was removed from the hook. Student also added `weatherIcon` (emoji table) and card styles. Re-reviewed; no code changed by AI. Type-check is clean. Oxlint shows 2× `preserve-caught-error` (the new error drops the original as `cause`). Oxfmt fails on 4 files, again because the editor's formatter strips trailing commas. Still open: °C rounding; `weatherIcon` falls back to `'Unknown'`, so an unknown code shows "Unknown Unknown"; two parallel code tables can drift apart; duplicated `try/catch` in both API functions; `GeoResult` outside `api.ts`.

## 2026-12-08 — Saved-locations state tool: decided (`useReducer`)

- **Did:** Nothing implemented yet. This resolves the 2026-12-07 deferral.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection + per-item fetch lifecycle. Criteria: consistency of `status`/`weather`/`error` across add/remove/refetch; how `idle → loading → success/error` is expressed; unit-testing the update logic in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`). Pointed at the student's own experience: `search()` in `useWeatherSearch` has to keep 5 separate `useState` setters in sync.
- **Decision & justification:** `useReducer`. In the student's words: "все изменения списка в одном месте" (all changes to the list live in one place).
- **Concepts explained:** —
- **TODO:** Define the action set and its types (discriminated union). Keep the reducer pure and unit-test it (Feature 8). Decide where `SavedLocation.id` comes from and how duplicates are handled. Decide where per-item refetch effects live.

## 2026-12-09 — Locations reducer (`src/state/lokationsReducer.ts`)

- **Did:** Student wrote a pure `locationsReducer` with a discriminated-union `LocationsAction`: `add` (ignored if the id already exists), `remove`, `refetch_started`, `refetch_success`, `refetch_error`. Every update is immutable (`map`/`filter`/spread). Commit `f31eb4f` also attaches the original error as `cause` in `api.ts`, which clears the `preserve-caught-error` warnings. Reviewed; no code changed by AI. Type-check, lint and format are clean.
- **Options considered:** Implements the logged `useReducer` decision. Review findings: the filename typo `lokations` will spread to every import; `default: return state` hides an unhandled new action, and an exhaustiveness (`never`) check would catch it at compile time; `refetch_error` keeps the old `weather`, so it's unclear whether the card shows stale data next to the error; duplicate detection by `id` only works if the id is derived from the location rather than random.
- **Decision & justification:** Unresolved (not student's call) — questions raised this review, not yet answered.
- **Concepts explained:** Exhaustiveness checking with `never` on a discriminated union. An action for an id that no longer exists is a safe no-op with `map`.
- **TODO:** Rename the file. Decide the `id` source and what counts as a duplicate. Decide what an errored card shows. Make the testing-strategy decision, then unit-test the reducer first.
- **Skills used:** /review

## 2026-12-09 — `SavedLocation.id` source & duplicate handling

- **Did:** Nothing implemented.
- **Options considered:** a random id (e.g. `crypto.randomUUID()`) vs an id derived from location data (which fields; is the same city in °C and °F one location or two?). Criteria: whether the reducer's `add` duplicate check can ever trigger; what the user expects when saving the same city twice; stability across reloads (persistence).
- **Decision & justification:** Deferred by student — revisit after the main features.
- **Concepts explained:** —
- **TODO:** Saving a location (Feature 4) needs some `id`. If a provisional source is used before this decision, log it as provisional. The reducer's duplicate check depends on this decision.

## 2026-12-09 — Saved-locations list: add & remove (commit `4558061`)

- **Did:** Student renamed the reducer file to `locationsReducer.ts`. They added `useSavedLocations` (wraps `useReducer`, exposes `add`/`remove`), a `SavedLocations` list component (empty state, per-item Remove button, temperature via a new `formatTemp(tempC, units)`), and a Save button in `App` that builds a `SavedLocation` from the current result with `id: String(place.id)` (the geocoding id; `id` added to `GeoResult`). `WeatherCard` now uses `formatTemp`, and the icon is `aria-hidden`. Reviewed; no code changed by AI. Type-check, lint, format and the starter smoke test pass.
- **Options considered:** No new gated decision. Using the geocoding id is a de facto provisional answer to the deferred id/duplicates question: the same city saved in °C and °F counts as a duplicate, and the second save is silently ignored. Review findings: Feature 4's per-item **refetch** isn't implemented (`refetch_*` actions are unused, and `status`/`error` aren't shown in the list); `formatTemp` still rounds only °F; a duplicate save gives no feedback; the list isn't persisted yet (Feature 5).
- **Decision & justification:** Unresolved (not student's call) — asked the student to confirm whether `place.id` is the provisional id choice.
- **Concepts explained:** —
- **TODO:** Implement per-item refetch (effects with abort, per the logged `AbortController` decision). Make `formatTemp` rounding consistent. Next gated decisions: testing strategy (only the starter smoke test exists) and the `useLocalStorage` hook design (Feature 5).
- **Skills used:** /review

## 2026-12-09 — Per-item refetch design

- **Did:** Nothing implemented yet.
- **Options considered:** one refresh at a time (a single `refreshingId` state + one effect in `useSavedLocations`) vs concurrent per-item refreshes (an effect per item, e.g. inside a per-item component, or tracked from reducer `status`). Criteria: cancellation when an item is removed mid-load; what happens when a second refresh starts; single source of truth vs the reducer's `status: 'loading'`; testability. Reading: `docs/hooks.md` → Basic Hooks → Using the Effect Hook.
- **Decision & justification:** One at a time via `refreshingId`, with the logic kept in the hook. In the student's words: "это проще всего понять (одно состояние и один эффект), не нужен отдельный компонент — логика списка остаётся в хуке" (easiest to understand: one state and one effect; no separate component needed; list logic stays in the hook).
- **Concepts explained:** —
- **Follow-up — concurrent refresh:** Student chose to disable all "Refresh" buttons while a refresh is in progress, so a second refresh can't abort the first. Justification (given later the same day): "чтобы второй запрос не прерывал первый" (so a second request doesn't abort the first).
- **Follow-up — extraction:** Student moved the per-item weather loading into a function `loadLocationWeather` outside the hook. In the student's words: "хук стал короче и проще: в эффекте остались только запуск и отмена" (the hook got shorter and simpler: the effect only starts and cancels).
- **TODO:** Handle the edge cases raised: an aborted refresh must not leave an item stuck in `loading`; refreshing the same id twice; an item removed mid-refresh; `refreshingId` vs `status` as two sources of "is loading".
- **Follow-up (implemented, uncommitted):** Student implemented it. `refresh()` dispatches `refetch_started` and sets `refreshingId`. The effect depends on `[refreshingId, latitude, longitude]`, where the coordinates are derived primitives, so it doesn't re-run on unrelated list changes. `loadLocationWeather(id, lat, lon, signal, dispatch)` in `src/state/` dispatches success/error and ignores `AbortError`. `.finally` resets `refreshingId` unless aborted. `remove()` clears `refreshingId` when removing the refreshing item, and the effect cleanup aborts. The list shows "Updating..." and a per-item `role="alert"` error, and Refresh buttons are disabled while `isRefreshing`. Reviewed; no code changed by AI. Type-check, lint and format are clean. Edge cases checked: remove mid-refresh, repeat refresh of the same id, and the Strict Mode double effect all behave correctly. Remaining: an errored card still shows the old temperature next to the error; Remove/Refresh buttons share the same accessible name across items; "Updating..." isn't announced to screen readers; a persisted `status: 'loading'` will matter for Feature 5; no tests yet.

## 2026-12-09 — Persistence design (`useLocalStorage`, Feature 5)

- **Did:** Nothing implemented yet.
- **Options considered:** a `useLocalStorage` hook that both reads (initial value) and writes, vs a hook that only writes, with reading done in `useReducer`'s lazy initializer. Criteria: Feature 5 says persistence lives in a **reusable custom hook**, not inline; corrupt or missing JSON; restoring items persisted mid-refresh (`status: 'loading'`); testability. Reading: `docs/hooks.md` → Custom Hooks, Advanced Hooks (`useReducer` init argument).
- **Decision & justification:** The hook only writes; reading happens in the `useReducer` initializer. Declined by student — chose this but gave no reason. Justification still owed (asked).
- **Concepts explained:** —
- **TODO:** Justify the choice against Feature 5's "reusable custom hook" wording. Handle invalid JSON and stale `loading` status on load.

## 2026-12-10 — Persistence + refresh hook extraction (commits `e119766`, `d0fdbd4`)

- **Did:** Student added `src/hooks/useLocalStorage.ts`: a generic `useLocalStorage<T>(key, value)` that writes `JSON.stringify(value)` in an effect, plus a plain `readFromStorage<T>(key, fallback)` that returns the fallback on missing or unparsable JSON. `useSavedLocations` reads via `useReducer`'s lazy init (third argument) and resets persisted `status: 'loading'` items to `idle`. The refresh logic moved into a new `useLocationRefresh(locations, dispatch)` hook (`refresh`/`cancel`/`isRefreshing`). Saved-list styles were added. Reviewed; no code changed by AI. Type-check, lint and format are clean.
- **Options considered:** Implements the logged persistence design. Review findings: `JSON.parse(text) as T` is an unchecked assertion, so valid JSON of the wrong shape (e.g. `{}`) makes `.map` throw during the first render and crashes the app; the empty `catch {}` on `setItem` silently swallows write failures (quota, private mode); `li button:first-of-type` couples layout to button order. The `useLocationRefresh` extraction wasn't discussed as a decision.
- **Decision & justification:** Persistence design: still Declined — justification owed. `useLocationRefresh` extraction: Unresolved (not student's call) — asking now.
- **Concepts explained:** `as` is a compile-time assertion, not a runtime check. Lazy init runs once on mount, whereas a direct `init()` call would run on every render.
- **TODO:** Validate the parsed data's shape before trusting it. Decide what to do on write failure. Give the two justifications. Testing strategy is still undecided (only the smoke test exists). The `/quiz-me` session was left at question 1, step 3.
- **Skills used:** /review, /quiz-me

## 2026-12-10 — First unit tests: `src/utils.test.ts` (commit `29ea84e`)

- **Did:** Student wrote 8 Vitest unit tests for `describeWeather`, `toFahrenheit`, `weatherIcon` and `formatTemp` (known code, unknown-code fallback, conversion, rounding, °C/°F formatting). `formatTemp` now rounds °C too, which closes the earlier rounding inconsistency. All 9 tests pass. Reviewed; no code changed by AI.
- **Options considered:** Testing strategy (what to test; how to mock the network: `vi.fn`/`vi.spyOn` on `fetch`, MSW, or mocking `api.ts`; asserting user-visible behavior with RTL + `userEvent`). Reading: `docs/README.md` → Vitest / RTL. Pure-function tests don't need any of these choices. Review findings: the `weatherIcon` test locks in the `'Unknown'` fallback that renders "Unknown Unknown"; test names like "returns correct …" don't state the expected behavior; no negative-temperature case; explicit `vitest` imports here vs globals in `App.test.tsx`; no test guards the two code tables against drifting apart.
- **Decision & justification:** Testing strategy: Unresolved — asked several times since 2026-12-08, not yet answered. Needed before hook/component tests.
- **Concepts explained:** A test that asserts questionable current behavior makes that behavior harder to change.
- **TODO:** Decide the testing strategy before testing hooks/components. Check coverage with `pnpm test --coverage` (or the project's coverage script).
- **Skills used:** /review

## 2026-12-10 — Reducer unit tests: `src/state/locationsReducer.test.ts` (commits `5a4a590`, `2ea6aac`)

- **Did:** Student wrote 7 tests: add, remove, `refetch_started` → loading, `refetch_success` → success + weather + no error, `refetch_error` → error status, only the matching item changes, a duplicate `add` returns the same state reference. All 16 tests pass. Reviewed; no code changed by AI.
- **Options considered:** No new gated decision; this is the pure update logic Feature 8 requires. Review findings: the `refetch_error` test doesn't assert the stored `error` message; immutability (input state/objects not mutated) is untested; `refetch_started` clearing a previous `error` is untested; an action for a non-existent id (the safe no-op the refresh design relies on when an item is removed mid-refresh) is untested; two `describe` blocks share the same name; test names say "adds a … status" instead of "sets"; the duplicate test depends on the still-deferred id decision.
- **Decision & justification:** Unresolved — the testing strategy was asked repeatedly and is still unanswered.
- **Concepts explained:** `toBe` (same reference) vs `toEqual` (same contents). A reference-identity assertion can verify "no change" in a reducer.
- **TODO:** Add the missing cases above. Decide what an errored card keeps (old weather?) before testing it.
- **Skills used:** /review

## 2026-12-10 — Testing strategy: network mocking

- **Did:** Nothing implemented yet.
- **Options considered:** `vi.fn`/`vi.spyOn` on global `fetch`; MSW (request-level handlers); mocking the `api.ts` module (`vi.mock`); or a combination. Criteria: how close the test is to real behavior; how many tests break when internals change but behavior doesn't; how easily abort, error and pending states can be simulated. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:** A combination: mock `fetch` when testing `api.ts`, and mock the `api` module when testing the hooks and `loadLocationWeather`. Declined by student — chose this but gave no reason. Justification still owed (asked).
- **Concepts explained:** —
- **TODO:** Give the reason. Decide which layer the component/`App` tests mock. Decide how "user-visible behavior" is asserted (RTL queries by role/label + `userEvent`).

## 2026-12-11 — Test suite review (commits `ef3ea1c`…`d0f0a51`)

- **Did:** Student added tests for `SearchBar` (empty-input error, `onSearch` with city + units), `WeatherCard` (name/country/°C/description, °F), `SavedLocations` (empty state, Remove/Refresh callbacks, Refresh disabled while refreshing, per-item error), `loadLocationWeather` (success/error dispatch, no dispatch on abort), `api.ts` (stubbed `fetch`: found / not found / server error / no internet / abort rethrown; `getWeather` mapping + server error), and `App` integration (`api` module mocked: search → result, not-found error, save). 37 tests pass; type-check, lint and format are clean. Reviewed; no code changed by AI.
- **Options considered:** In practice the student mocked the `api` module for `App` too, and asserts with RTL role/label queries + `userEvent`. That de facto answers the two open strategy sub-questions. Review findings: **no hook tests** (`useWeatherSearch`, `useSavedLocations`, `useLocationRefresh`, `useLocalStorage`), so persistence (Feature 5) and refresh/abort/cleanup (Feature 6) behavior is untested; the loading indicator isn't tested; the App "saves the city" test only asserts the empty message is gone, not that Paris appears in the saved list; the api abort test checks the message `'Aborted'`, not `name === 'AbortError'` (which is what the callers rely on); there's no test that `signal` is forwarded to `fetch`; `SearchBar` trim / error-clears-on-typing / disabled-while-loading aren't tested; duplicate `describe` names again; `getByRole('button', { name: 'Remove' })` only works with a single item (the accessible-name issue).
- **Decision & justification:** Network-mocking strategy: still Declined — justification owed.
- **Concepts explained:** Assert on what the caller relies on (`err.name`), not incidental details (message text).
- **TODO:** Hook tests (`renderHook`), loading-state test, stronger save assertion (`within` the saved-locations section), abort/`signal` tests, coverage check (`pnpm test --coverage`). Feature 7 (Error Boundary) not started.
- **Skills used:** /review

## 2026-12-11 — Concept: Error Boundary

- **Did:** Concept explanation only; no code.
- **Options considered:** Not yet presented. Error Boundary design criteria to come: where the boundary sits (which subtree), what the fallback shows, how the user recovers/retries, what is logged vs surfaced, how the test-trigger button demonstrates it. Reading: `docs/README.md` → Error Boundary (react.dev).
- **Decision & justification:** Unresolved (not student's call) — design decision not yet asked; explanation step only.
- **Concepts explained:** Error Boundaries catch errors thrown during render/lifecycle of descendants, not in event handlers or async code. Only class components can be boundaries (`getDerivedStateFromError` + `componentDidCatch`). A demo button should set state so the throw happens during render. The fallback needs a recovery path. Asked the student to explain it back.
- **TODO:** Student explains it back; then the Error Boundary design decision.
- **Skills used:** /explain
