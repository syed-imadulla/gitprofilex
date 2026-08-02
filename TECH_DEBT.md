# GitProfileX Technical Debt Register
> v0.1.0-beta | Updated: 2026-08-02

This document tracks intentional shortcuts, known stubs, and future architectural improvements. Items are prioritized by impact. Reference this before starting each milestone.

---

## Priority 1 — Must Fix Before GA

| ID | Item | File | Impact |
|---|---|---|---|
| TD-001 | `fetch()` has no timeout — stalled GH connections hold open | `GraphQLClient.ts` | Reliability |
| TD-002 | `getRepositories` not implemented — throws in production | `GithubRepositoryImpl.ts` | Correctness |
| TD-003 | `GithubClientImpl` is an empty stub — dead abstraction | `github-sdk/src/core/GithubClientImpl.ts` | Confusion |
| TD-004 | No request timeout middleware in `RequestPipeline` | `middlewares.ts` | Reliability |

### TD-001 — Fetch Timeout
**Risk:** A stalled GitHub API connection holds the request open indefinitely, exhausting the connection pool under load.  
**Fix:** Wrap `fetch()` in `Promise.race([fetch(...), timeout(10_000)])` or use `AbortController` with a signal.

### TD-002 — getRepositories Not Implemented
**Risk:** Any call path that reaches `getRepositories` will throw an uncaught `Error` at runtime.  
**Fix:** Implement paginated GQL/REST fetching in v0.2 (Language Card milestone).

### TD-003 — GithubClientImpl Empty Stub
**Risk:** `GithubClient` interface exists but `GithubClientImpl` implements nothing. Developers discovering this interface will expect it to work.  
**Fix:** Either delete the abstraction (it's redundant with `GithubRepositoryImpl`) or implement it properly. Don't maintain empty interfaces.

### TD-004 — No Timeout Middleware
**Risk:** Long-running requests have no global timeout at the middleware level.  
**Fix:** Add a `TimeoutMiddleware` that aborts the request context after a configurable duration.

---

## Priority 2 — Address in v0.2

| ID | Item | File | Impact |
|---|---|---|---|
| TD-005 | Duplicate `providers/` directory with dead `GithubProvider.ts` | `plugin-github` | Confusion |
| TD-006 | `Provider<T>` interface uses `params: any` | `core/interfaces/Provider.ts` | Type safety |
| TD-007 | `UserMapper.toDomain()` input is typed `any` | `github-sdk/src/mappers/UserMapper.ts` | Type safety |
| TD-008 | `CircuitBreakerMiddleware` state is in-memory; resets on restart | `middlewares.ts` | Reliability |
| TD-009 | `StatsCard` hardcodes width/height defaults (495/195) | `StatsCard.ts` & use case | Inflexibility |
| TD-010 | Integration tests don't assert SVG structure | `stats.test.ts` | Coverage |

### TD-005 — Dead providers/ Directory
The `providers/` (plural) directory is a leftover copy of `provider/`. Delete it before it causes import ambiguity.

### TD-006 — Provider Interface uses `any`
```ts
// Current — defeats generic parameter
fetchData(params: any): Promise<T>;
// Should be
fetchData(username: string): Promise<T>;
```

### TD-007 — UserMapper Input typed `any`
The `UserMapper.toDomain(user: any)` function should accept a typed `GithubUserGqlResponse` interface mirroring the GQL response shape. This enables compile-time checking of the API contract.

### TD-008 — Circuit Breaker State Not Persisted
The `CircuitBreakerMiddleware` resets its failure count on every restart, meaning a broken API won't be "remembered" across deployments. For v0.2, use Redis or a simple file-backed state store.

---

## Priority 3 — Track for v0.3+

| ID | Item | Notes |
|---|---|---|
| TD-011 | No OpenTelemetry tracing spans | Every use-case and SDK call should emit traces |
| TD-012 | SVG cache is in-process only | Multi-instance deploys each maintain separate caches; should use Redis |
| TD-013 | No SVG sanitization | XSS risk if user-controlled strings flow into SVG text elements without escaping |
| TD-014 | `HeuristicFontMetrics` is inaccurate for CJK/emoji | Arabic, CJK characters are significantly wider than `fontSize * 0.60` |
| TD-015 | No Zod schema versioning | API query schema changes are not version-gated |

### TD-013 — SVG XSS Risk ⚠️
**This is the most important item in Priority 3.**  
If `data.name` or any other user-supplied string is inserted into an SVG text node without escaping, an attacker can supply a username that injects `</text><script>...</script>` into the SVG. All user-derived strings passed to SVG text nodes must be HTML-entity-escaped before insertion.

---

## Resolved Debt (this release)

| ID | Resolved | Resolution |
|---|---|---|
| ~~TD-R01~~ | Memory leak in StatsController | Replaced `Map` with `LRUCache` (max 500, 2h TTL) |
| ~~TD-R02~~ | Cache stampede | Cached the `Promise`, not the resolved value |
| ~~TD-R03~~ | `process.env` bypassing token pool | Removed; `AuthenticationMiddleware` handles auth |
| ~~TD-R04~~ | Generic error swallowing in `GraphQLClient` | Typed `RateLimitError`, `AuthError`, `UpstreamError` |
| ~~TD-R05~~ | `GithubProvider` depending on concrete class | Injected `GithubRepository` interface via DI token |
| ~~TD-R06~~ | Empty DI container | Full composition root implemented |
| ~~TD-R07~~ | `ThemeResolver` stub | Implemented with `dracula` and `github-dark` support |
| ~~TD-R08~~ | Silent `getRepositories` returning `[]` | Now throws `Error` with descriptive message |
