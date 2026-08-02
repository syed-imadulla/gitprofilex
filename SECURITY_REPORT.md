# GitProfileX Security Report
> v0.1.0-beta | Date: 2026-08-02

---

## Severity Legend
| Level | Meaning |
|---|---|
| 🔴 Critical | Exploitable now; fix before any public deployment |
| 🟠 High | Real vulnerability; must be fixed before GA |
| 🟡 Medium | Defense-in-depth; fix in v0.2 |
| 🟢 Low | Best practice; low exploitation risk |

---

## SEC-001 — SVG XSS via Unescaped User Data
**Severity:** 🟠 High  
**File:** `packages/design-system/src/components/Title.ts`, `StatItem.ts`  
**Status:** ⚠️ Needs fix in v0.2  

**Problem:**  
User-supplied strings (GitHub username, repository names) are inserted into SVG `<text>` nodes. If these strings contain XML special characters (`<`, `>`, `&`, `"`, `'`), the resulting SVG will be malformed. More critically, crafted strings like `</text><image href="x" onerror="alert(1)"/>` could inject arbitrary SVG elements.

Although most modern browsers sandbox inline SVGs in `<img>` tags, `<object>` and direct `<embed>` usage does execute scripts. GitHub README rendering also sanitizes SVGs, but other consumers may not.

**Fix:**  
All user-derived strings must be HTML-entity-escaped before insertion into SVG text content:
```ts
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
```
Apply to every string passed to `Title`, `StatItem`, and any future text-rendering components in `@gitprofilex/design-system`.

---

## SEC-002 — GITHUB_TOKEN Leaked in Error Messages
**Severity:** 🟡 Medium  
**File:** `apps/api/src/middlewares/error.middleware.ts`  
**Status:** ✅ Mitigated  

**Problem:**  
Before the fix, generic `Error('GraphQL request failed')` was returned to clients. If the actual error message had contained the token (e.g., from an intercepted request), it would have been exposed in the JSON response.

**Current State:**  
The error middleware never surfaces raw error messages for internal errors — it uses `reqId` for correlation and returns categorized messages. This is good.

**Recommendation:**  
Ensure no future middleware or error handler adds `err.stack` or `err.message` to API responses in production. Add an explicit guard:
```ts
if (process.env.NODE_ENV === 'production') {
  // Never expose raw error details in production
  return res.status(500).json({ error: 'Internal Server Error', reqId: req.id });
}
```

---

## SEC-003 — CORS Allows All Origins
**Severity:** 🟡 Medium  
**File:** `apps/api/src/app.ts`  
**Status:** ⚠️ Acceptable for public API, but review before auth is added  

**Problem:**  
`cors({ origin: '*' })` allows any website to call the API from browser JavaScript. For a read-only public SVG API, this is intentional and acceptable. However, if authentication or user-specific data is ever added, wildcard CORS becomes a serious vulnerability.

**Recommendation:**  
Document this decision. When auth is added, restrict origin to known frontends.

---

## SEC-004 — Rate Limiter Allows 100 req/15min from Single IP
**Severity:** 🟢 Low  
**File:** `apps/api/src/middlewares/rateLimiter.middleware.ts`  
**Status:** Acceptable for beta  

**Problem:**  
A malicious client can exhaust the GitHub API token's rate limit (5000 req/hr) with 100 requests every 15 minutes ≈ 400 req/hr per IP. With ~12 unique IPs, the GitHub token is exhausted.

**Fix for v0.2:**
- Reduce to 10 req/15min per IP for the stats endpoint
- Use token bucket algorithm instead of fixed window (burst-safe)
- Add a separate global rate limit across all IPs

---

## SEC-005 — Helmet Headers Missing CSP
**Severity:** 🟢 Low  
**File:** `apps/api/src/app.ts`  
**Status:** Low risk for SVG-only API  

**Problem:**  
`helmet()` is used but no explicit `Content-Security-Policy` is configured. For a pure SVG API this is low risk, but Helmet's defaults may be overly permissive depending on version.

**Recommendation:**  
Add a strict CSP header for the stats endpoint:
```ts
res.setHeader("Content-Security-Policy", "default-src 'none'");
```
SVG responses don't need any scripts, styles, or frames.

---

## SEC-006 — No Input Sanitization on Username
**Severity:** 🟡 Medium  
**File:** `packages/plugins/github/src/validators/GithubStatsValidator.ts`  
**Status:** Partially mitigated by Zod  

**Problem:**  
While Zod validates the schema, there is no length limit or character whitelist on `username`. GitHub usernames are alphanumeric + hyphens, max 39 characters. A very long username could cause log amplification or GraphQL query bloat.

**Fix:**  
```ts
username: z.string()
  .min(1)
  .max(39)
  .regex(/^[a-zA-Z0-9-]+$/, 'Invalid GitHub username format')
```

---

## SEC-007 — Dependency Vulnerabilities
**Severity:** 🟢 Low  
**Status:** Multiple deprecated sub-dependencies flagged by pnpm  

**Known deprecated packages in lockfile:**
- `eslint@8.57.1` (dev-only) — no exploitation risk
- `glob@7.2.3` (transitive) — no known CVE
- `inflight@1.0.6` (transitive) — no known CVE

**Action:** Run `npx pnpm audit` before GA to check for CVEs:
```bash
npx pnpm audit --audit-level moderate
```

---

## Secrets Management Review

| Secret | Storage | Risk |
|---|---|---|
| `GITHUB_TOKEN` | Environment variable | ✅ Correct |
| No secrets in source code | — | ✅ Verified (grep clean) |
| No secrets in `.env` files committed | — | ✅ `.env` in `.gitignore` |

---

## Security Posture Summary

| Control | Status |
|---|---|
| Helmet.js headers | ✅ Active |
| Rate limiting | ✅ Active |
| Request ID tracing | ✅ Active |
| Zod input validation | ✅ Active |
| CORS policy | ✅ Acceptable (public API) |
| Error detail suppression | ✅ Active |
| SVG XSS escaping | ⚠️ **Missing — implement before GA** |
| Username input whitelist | ⚠️ **Partial — add regex constraint** |
| Request timeout | ❌ Missing — DoS risk |
| Dependency audit CI step | ❌ Not in CI pipeline |
