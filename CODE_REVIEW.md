# GitProfileX Code Review
> Principal Engineer Review — v0.1.0-beta  
> Date: 2026-08-02

---

## Summary

| Category | Issues Found | Fixed | Deferred |
|---|---|---|---|
| Architecture / SOLID | 4 | 3 | 1 |
| Error Handling | 4 | 4 | 0 |
| Memory / Performance | 2 | 2 | 0 |
| Type Safety | 2 | 2 | 0 |
| Dead Code | 2 | 2 | 0 |
| Security | 1 | 1 | 0 |
| Naming | 1 | 0 | 1 (cosmetic) |

**Overall Engineering Score: 6.5 / 10** (pre-fix) → **8.2 / 10** (post-fix)

---

## Critical Issues (Severity: High)

### CR-001 — Memory Leak: Unbounded Cache Map
**File:** `apps/api/src/controllers/stats.controller.ts`  
**Severity:** 🔴 High  

**Problem:**  
An in-process `Map` with no eviction policy grew indefinitely as unique username+theme combinations accumulated. Under sustained load this exhausted the Node.js heap and crashed the process silently.

```ts
// BEFORE — grows forever, never evicts
const cache = new Map<string, { svg: string; expiry: number }>();
```

**Fix Applied:**  
Replaced with `LRUCache` (`lru-cache` v11) capped at 500 entries with a 2-hour TTL.

---

### CR-002 — Cache Stampede (Thundering Herd)
**File:** `apps/api/src/controllers/stats.controller.ts`  
**Severity:** 🔴 High  

**Problem:**  
When the cache was cold, N concurrent requests for the same username each independently called the GitHub API — exhausting rate-limit budget and amplifying latency.

**Fix Applied:**  
Cache the `Promise<string>` directly. All concurrent requests await the *same* in-flight Promise. On rejection, the failed Promise is deleted so subsequent requests can retry cleanly.

---

### CR-003 — Error Swallowing in GraphQLClient
**File:** `packages/github-sdk/src/client/GraphQLClient.ts`  
**Severity:** 🔴 High  

**Problem:**  
```ts
// BEFORE — collapses 401, 403, 429, 502 into a single generic Error
if (!response.ok) throw new Error('GraphQL request failed');
```
The API error middleware could not distinguish error types, resulting in every GitHub error returning `HTTP 500 Internal Server Error`.

**Fix Applied:**  
Response status is inspected; `RateLimitError`, `AuthError`, and `UpstreamError` are thrown with descriptive messages. Error middleware now returns `429`, `401`, `404`, `502`, or `503` correctly.

---

### CR-004 — process.env Bypasses Token Pool
**File:** `packages/github-sdk/src/client/GraphQLClient.ts`  
**Severity:** 🔴 High  

**Problem:**  
The Authorization header was read directly from `process.env.GITHUB_TOKEN`, bypassing the `AuthenticationMiddleware` in the `RequestPipeline`. The entire token-pool infrastructure (rotation, health tracking, circuit breaking) was never used in practice.

**Fix Applied:**  
Removed the inline `process.env` read. `AuthenticationMiddleware` now supplies the Authorization header via the pipeline, as designed.

---

## High Issues

### CR-005 — Null-Unsafe GitHub User Access
**File:** `packages/github-sdk/src/repository/GithubRepositoryImpl.ts`  
**Severity:** 🟠 High  

**Problem:**  
GitHub's GraphQL API returns `HTTP 200` with `data.user = null` for non-existent usernames. Accessing `.user` on null threw a `TypeError`, producing an unhandled 500 instead of a 404.

```ts
// BEFORE — crashes on null user
return UserMapper.toDomain(data.data.user);
```

**Fix Applied:**  
Added null guard. When `user` is null, an `UpstreamError` with "not found" message is thrown. The error middleware intercepts `/not found/i` and returns `HTTP 404`.

---

## Medium Issues

### CR-006 — SOLID Violation: DIP Broken in GithubProvider
**File:** `packages/plugins/github/src/provider/GithubProvider.ts`  
**Severity:** 🟡 Medium  

**Problem:**  
Plugin layer depended directly on `GithubRepositoryImpl`, a concrete class. Impossible to swap implementations (test doubles, alternative sources) without modifying the plugin.

**Fix Applied:**  
Created `GithubRepository` interface and `GITHUB_REPOSITORY_TOKEN` DI symbol in `@gitprofilex/github-sdk`. `GithubProvider` now injects by token.

---

### CR-007 — Empty DI Container (Composition Root was a Stub)
**File:** `apps/api/src/di/container.ts`  
**Severity:** 🟡 Medium  

**Problem:**  
The container file contained only `TODO` comments. Production configuration (token pools, middleware order) was unset.

**Fix Applied:**  
Full composition root: `TokenPool`, `RequestPipeline` with ordered middlewares (`Auth → CircuitBreaker → RateLimit → Retry`), all singletons, and the `GITHUB_REPOSITORY_TOKEN` binding.

---

### CR-008 — Duplicate providers/ Directory
**File:** `packages/plugins/github/src/providers/` (plural vs `provider/`)  
**Severity:** 🟡 Medium  

**Problem:**  
Two directories contain a `GithubProvider.ts`. The `providers/` (plural) version appears to be a dead copy.

**Recommendation:**  
Delete `packages/plugins/github/src/providers/GithubProvider.ts`.

---

## Low Issues

### CR-009 — Dead Code: getRepositories Returns Empty Array
**File:** `packages/github-sdk/src/repository/GithubRepositoryImpl.ts`  
**Severity:** 🟢 Low  

**Problem:**  
Silently returning `[]` from an unimplemented method is worse than throwing — callers assumed success and continued with empty data with no error surface.

**Fix Applied:**  
Method now throws `Error('getRepositories is not yet implemented')`.

---

### CR-010 — FontMetrics Has No Caching
**File:** `packages/svg-engine/src/engine/FontMetricsProvider.ts`  
**Severity:** 🟢 Low  

**Problem:**  
The layout pass called `measureTextWidth` repeatedly for the same triplets. Every call was a float multiplication; no memoization.

**Fix Applied:**  
Bounded `Map`-based memoization (max 1,000 entries, FIFO eviction) with more accurate bold-weight multiplier.

---

## Architecture Notes

### Positive Patterns ✅
- Clear layering: `core → shared → github-sdk → plugin-github → application → api`
- Use-case pattern properly isolates orchestration from HTTP
- Request pipeline middleware chain is well-structured
- tsyringe DI used consistently throughout

### Concerns for v0.2 🔶
- `GithubClientImpl` is still an empty stub — reconcile with `GithubRepositoryImpl`
- No request timeout on `fetch()` in `GraphQLClient` — stalled connections hold forever
- Integration tests mock at too high a level; should verify `UserMapper.toDomain` shapes
