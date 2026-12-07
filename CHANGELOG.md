# Decision log — Weather Dashboard (Task 1)

## 2026-12-07 — Data types review & temperature units strategy

- **Did:** Student wrote `src/types.ts` (API response types, `Units`, `Status`, `SavedLocation` per spec). Reviewed it; no code changed by AI.
- **Options considered:** (a) request temperature from the API in the user's selected unit (`temperature_unit` param) vs (b) always request Celsius, store in `tempC`, convert at display time. Criteria: what number ends up in `tempC`, whether a unit change needs a new request.
- **Decision & justification:** Always request Celsius, store in `tempC`, convert to °F only when displaying — "при смене единиц не нужен новый запрос" (switching units doesn't need a new request).
- **Concepts explained:** `useEffect` cleanup (runs before the effect re-runs and on unmount; abort vs ignore stale responses), student explained it back correctly. API response types are compile-time promises, not runtime checks (`res.json()` is untyped; optional fields like `country`). The fixed `SavedLocation` shape allows inconsistent status/weather/error combinations, so the update logic has to keep it consistent.
- **TODO:** Revisit whether `GeoResult.country` should be optional; decide the source of `SavedLocation.id`; `useState` vs `useReducer` decision for the collection is still open; bonus question on the `Countdown` example (stacked intervals) is still unanswered.
- **Skills used:** /explain, /review
