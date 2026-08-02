# GitProfileX End-to-End Tests

This workspace package contains Playwright visual regression and end-to-end tests.

## Visual Testing Strategy

We use a three-tiered approach to visual regression testing to ensure both speed and reliability.

### 1. Pure Renderer Tests (`pnpm test:renderer`)
- **Scope**: Tests the `StatsCard` output directly to SVG via `XmlWriter` entirely in memory.
- **Dependencies**: None. No HTTP server, no GitHub API.
- **Speed**: Fastest.
- **Stability**: 100% Deterministic.

### 2. API Integration Tests (`pnpm test:integration`)
- **Scope**: Tests the full API stack through Playwright.
- **Dependencies**: Express API bootstrapped with `MOCK_GITHUB=true`.
- **Speed**: Fast.
- **Stability**: Deterministic. Network logic is executed, but external APIs are mocked.

### 3. End-to-End Tests (`pnpm test:e2e`)
- **Scope**: Tests the Playwright browser interacting with the live React Playground UI and the real Express API calling the real GitHub API.
- **Dependencies**: React Playground, Express API, and `GITHUB_TOKEN`.
- **Speed**: Slow.
- **Stability**: Variable depending on network conditions. Only run this if a valid `GITHUB_TOKEN` is available.
