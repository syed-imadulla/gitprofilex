# GitProfileX Architecture

GitProfileX is designed using a multi-package Monorepo structure orchestrated by `pnpm`, with strict separation of concerns, heavily inspired by Clean Architecture principles.

## Core Packages

- **`@gitprofilex/core`**: The foundational interfaces (`Provider`, `Plugin`, `Card`, `Registry`).
- **`@gitprofilex/shared`**: Shared Domain Models (e.g., `GithubUser`, `Repository`) and utility types.
- **`@gitprofilex/svg-engine`**: A generic Virtual DOM implementation capable of composing structured nodes and rendering them to highly optimized, responsive SVG strings. It supports constraints and heuristic font-metrics.
- **`@gitprofilex/theme-engine`**: A token-based design system managing CSS variables and palettes across multiple themes (e.g., Dracula, GitHub Dark).
- **`@gitprofilex/application`**: Application layer UseCases (e.g., `GenerateStatsCardUseCase`) that orchestrate domain logic.

## Application Modules

- **`apps/api`**: An Express server providing the HTTP interface, routing, validation (Zod), and security middlewares (Helmet, caching, rate limiting).
- **`apps/playground`**: A React application providing a live visual interface to preview, configure, and export cards in real time.

## Plugins & SDKs

- **`@gitprofilex/github-sdk`**: Handles robust communication with GitHub APIs, including intelligent retries and rate limit management.
- **`@gitprofilex/plugin-github`**: Implements the `Provider` interface. It aggregates SDK calls and transforms raw API data into refined DTOs (`StatsCardData`).

## Cards

- **`@gitprofilex/card-stats`**: The flagship implementation of a GitProfileX card. Composes SVG primitives from the `svg-engine` to render user statistics visually, applying layout, sizing, and theme tokens dynamically.
