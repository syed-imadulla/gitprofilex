# Theme Development Guide

GitProfileX manages aesthetics through a decoupled `theme-engine`.

## Adding a New Theme

Themes are defined as simple token dictionaries. 

1. Navigate to `packages/theme-engine/src/themes`.
2. Create a new file (e.g., `synthwave.ts`).
3. Define the `ThemeTokens`:

```typescript
import { ThemeTokens } from '../interfaces/ThemeTokens';

export const synthwave: ThemeTokens = {
  bg_color: '#2b213a',
  title_color: '#ff7edb',
  text_color: '#f97e72',
  icon_color: '#f6eb61',
  border_color: '#34294f'
};
```

4. Export your theme in the registry (`packages/theme-engine/src/themes/index.ts`).

## How It Works

When a user requests `?theme=synthwave`, the `ThemeResolver` looks up the token map. The `svg-engine` then applies these hex codes dynamically to the virtual nodes during render, ensuring no hardcoded CSS strings clutter the logic layer.
