# Contributing to GitProfileX

We welcome contributions! GitProfileX is built as a highly modular pnpm workspace monorepo.

## Documentation First
Before making changes, please review our comprehensive guides:
- [Architecture Guide](docs/ARCHITECTURE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Plugin Development](docs/PLUGIN_DEVELOPMENT.md)
- [Theme Development](docs/THEME_DEVELOPMENT.md)
- [Playground Guide](docs/PLAYGROUND_GUIDE.md)

## Project Structure
- `apps/api`: Express HTTP entrypoint.
- `apps/playground`: React Vite application for visual preview.
- `apps/e2e`: Playwright visual regression tests.
- `packages/svg-engine`: AST-based layout and rendering engine.
- `packages/theme-engine`: Token-based design system.
- `packages/application`: Use Cases and orchestration.
- `packages/plugins/*`: Data source integrations (e.g., GitHub, LeetCode).
- `packages/card-*`: UI Components extending VirtualNode.

## Setup
1. Fork and clone the repository.
2. Run `pnpm install` at the root.
3. (Optional but recommended) Create a `.env` file in `apps/api` with your `GITHUB_TOKEN`.
4. Run `pnpm run dev` to start both the API and Playground concurrently.

## Pull Requests
- Ensure all tests pass: `pnpm run test`
- Follow the existing Clean Architecture patterns.
- Do NOT bypass the Use Case layer to couple Controllers with Plugins directly.

## Visual Testing Strategy
We use a three-tiered approach to Playwright visual regression testing in `apps/e2e`:

1. **Category 1: Pure Renderer Tests** (`pnpm test:renderer`)
   - Tests `StatsCard` rendering to SVG via `XmlWriter` purely in-memory.
   - Deterministic and fast (no HTTP, no GitHub API).
2. **Category 2: API Integration Tests** (`pnpm test:integration`)
   - Bootstraps the Express API with `MOCK_GITHUB=true`.
   - Tests the full API stack excluding real network calls.
3. **Category 3: End-to-End Tests** (`pnpm test:e2e`)
   - Requires `GITHUB_TOKEN`.
   - Tests the Playwright browser interacting with the live React Playground and real GitHub API.
