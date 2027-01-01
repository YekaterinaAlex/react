# Decision log — GitHub Explorer (Task 4)

## 2026-12-30 — Query library

- **Did:** Recorded the student's library choice. No implementation changes.
- **Options considered:** Redux Toolkit with RTK Query or Zustand with TanStack Query. Compare client state, cache identity, freshness, invalidation, setup and testing in the “Questions to weigh” sections of docs/state-management.md and docs/queries.md.
- **Decision & justification:** “In Task 3, I chose Redux Toolkit. For Task 4, I want to learn RTK Query.”
- **Concepts explained:** Client state, server state and how query arguments identify cached results.
- **TODO:** Unresolved (not student's call) — cache TTL, refresh behavior, routing, unit testing and Playwright scope have yet to be discussed.

## 2026-12-30 — GitHub REST API and repository search

- **Did:** Recorded the API and search scope.
- **Options considered:** Repository or user search in docs/TASK.md, with pagination and a detail view.
- **Decision & justification:** “I chose the GitHub REST API because I want to gain experience with a new real-world API that supports search, pagination, and repository details.”
- **Concepts explained:** RTK Query uses the endpoint and serialized query arguments to identify a cache entry.
- **TODO:** Identify which search arguments distinguish cached result pages.

## 2026-12-31 — Search on submit

- **Did:** Recorded when a new search starts.
- **Options considered:** Search on submit, on each change, or after a typing pause. Compare request frequency and response timing against the API limits in docs/TASK.md.
- **Decision & justification:** “I chose the on-submit search strategy because GitHub API has rate limits.”
- **Concepts explained:** The text being edited can differ from the last submitted search.
- **TODO:** Explain which search term pagination should use while the input has unsubmitted edits.
