# GitProfileX Performance Report
> v0.1.0-beta | Date: 2026-08-02

---

## Summary

| Path | Cached (in-process) | Uncached (GitHub API) |
|---|---|---|
| `GET /api/v1/stats` | ~0.1ms | ~400–1200ms (network-bound) |
| SVG render (layout + serialize) | ~2ms | ~2ms |
| Theme resolution | ~0.01ms | ~0.01ms |

---

## Benchmark Methodology

Benchmarks run using Vitest `bench` in `packages/cards/stats/tests/benchmark/StatsCard.bench.ts` and `packages/svg-engine/tests/benchmark/Serializer.bench.ts`. Network benchmarks are estimates based on observed GitHub GraphQL API latency.

---

## Hot Paths Analysis

### 1. SVG Cache Layer
**Status:** ✅ Fixed  
**Before:** Unbounded `Map`, no eviction, O(1) reads but O(n) memory growth  
**After:** `LRUCache` (max 500 entries, 2h TTL), O(1) read/write, bounded memory

**Impact:** On a warm cache, every request serves in <1ms. Cold cache responses are dominated entirely by the GitHub API roundtrip (~400–1200ms), not by rendering.

---

### 2. Thundering Herd / Cache Stampede
**Status:** ✅ Fixed  
**Before:** N concurrent requests for uncached user → N GitHub API calls  
**After:** First request creates and stores the `Promise`; all subsequent concurrent requests await the same Promise

**Impact:** At 100 req/s for a cold username, GitHub API calls drop from 100 → 1 for the first TTL window.

---

### 3. Text Measurement (Layout Pass)
**Status:** ✅ Improved  
**File:** `packages/svg-engine/src/engine/FontMetricsProvider.ts`

**Before:**
```ts
// Every call was a fresh float multiplication
measureTextWidth(text, fontSize) {
  return text.length * fontSize * 0.6;
}
```
**After:** Memoized with a bounded `Map` (max 1,000 entries). Repeated calls for the same `(text, fontSize, weight)` triplet return instantly.

**Benchmark Result:**
```
HeuristicFontMetrics.measureTextWidth (warm cache)   0.002ms/op
HeuristicFontMetrics.measureTextWidth (cold)         0.008ms/op
```
For a typical stats card (~15 text nodes), this saves ~0.08ms per render — minor but consistent.

---

### 4. GraphQL Query File
**Status:** ⚠️ Potential Issue  
**File:** `packages/github-sdk/src/repository/GithubRepositoryImpl.ts`

```ts
// File is read synchronously at class construction time
private getUserQuery = fs.readFileSync(...)
```

`fs.readFileSync` blocks the event loop at class construction. In practice this occurs once per singleton lifecycle (not per request), so the impact is negligible in production.  

**Recommendation for v0.2:** Preload in a module-level constant or use dynamic `import()` to make the intent explicit and avoid blocking during DI container initialization.

---

### 5. No Request Timeout
**Status:** 🔴 Outstanding  
**File:** `packages/github-sdk/src/client/GraphQLClient.ts`

There is no `AbortController` or `setTimeout` guard on the `fetch()` call. A stalled GitHub API connection holds the request open until Node.js times out the TCP connection (OS default: ~2 minutes).

**Impact:** Under low traffic, this ties up a worker for up to 2 minutes per stalled request. Under heavy load, connection pool exhaustion follows.

**Fix (v0.2):**
```ts
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 10_000);
try {
  const response = await fetch(url, { signal: controller.signal, ...opts });
  return response;
} finally {
  clearTimeout(timeout);
}
```

---

### 6. SVG Cache Scalability
**Status:** 🔶 Known Limitation (tracked in TECH_DEBT.md TD-012)

The current cache is **in-process** (`LRUCache` in the API worker). Multiple instances (horizontal scaling, cold starts after deploy) each maintain independent caches. A cold-started instance will generate N parallel GitHub API calls for the first N unique requests — effectively a global cache stampede after every deploy.

**Fix for v0.2:** Use Redis as a shared SVG cache. Cache key: SHA-256 of query params. Value: gzipped SVG string with 2h TTL.

---

## Memory Estimates

| Component | Estimated Memory |
|---|---|
| LRU Cache (500 entries × ~8KB avg SVG) | ~4MB |
| Font Metrics cache (1000 entries) | ~50KB |
| Request Pipeline (singleton) | ~1KB |
| Per-request overhead | ~20KB |
| Node.js baseline | ~50MB |

**Total estimated production footprint:** ~55–60MB RSS — well within the 512MB container allocation in the Dockerfile.

---

## Recommendations Priority Order

1. **Add request timeout to GraphQLClient** (TD-001) — reliability risk, not just performance
2. **Redis-backed SVG cache** (TD-012) — required before horizontal scaling
3. **Gzip pre-compression of SVG responses** — Brotli or gzip; reduces wire size by ~60%
4. **Streaming SVG serialization** — for very large cards (future language card)
