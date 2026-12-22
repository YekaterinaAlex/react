# Decision log — Mini-shop (Task 3)

## 2026-12-22 — State library choice

- **Did:** Chose the global state library. No code written yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, how each gives selective subscriptions (partial updates), immutability model, persistence middleware/tooling, how the store is tested and reset between tests. Noted that the choice pairs with the query library in Task 4 (Redux Toolkit → RTK Query, Zustand → TanStack Query). Reading: `docs/state-management.md` → _Theory_, _Questions to weigh_.
- **Decision & justification:** Redux Toolkit — "because I want to learn how it works."
- **Concepts explained:** —
- **TODO:** Next decision: store shape / slices (products vs cart, cart item shape, derived values).
