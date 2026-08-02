# Playground Guide

The GitProfileX Playground is a React application (`apps/playground`) built with Vite and Tailwind CSS v4. It acts as an interactive configuration tool for generating API URLs and Markdown snippets.

## Architecture

- **No SVG Generation**: The Playground does NOT import the `svg-engine` or any GitHub logic. It is a pure client. It renders the actual SVG returned by the `/api/v1/stats` endpoint in an `<img>` tag.
- **Bi-directional URL Sync**: Form controls (inputs, dropdowns, toggles) are automatically synchronized with the URL query parameters. This allows users to bookmark or share exact configuration states.

## Development

```bash
# From the root directory
pnpm --filter playground dev
```
The Playground will be available at `http://localhost:4000` (by default, when run via `turbo dev`, ports are auto-assigned, but typically Vite uses 5173).

## Key Components
- `App.tsx`: Main state and URL sync logic.
- `SvgPreview.tsx`: Handles `loading`, `error`, and successful image rendering states for the generated SVG.
- `controls/`: Reusable Tailwind-styled form inputs with full accessibility support.
