# Plugin Development Guide

GitProfileX utilizes a plugin architecture allowing you to extend its data-fetching capabilities across different platforms.

## What is a Plugin?

A plugin in GitProfileX implements the `Provider` interface and is responsible for interacting with an external API (like GitHub, GitLab, WakaTime, etc.), aggregating the data, and transforming it into standard DTOs.

## Creating a Plugin

1. Create a new package under `packages/plugins/plugin-[name]`.
2. Implement the core interfaces:
   - **Provider**: Connects to the SDK or API.
   - **Aggregator**: Merges multiple API calls into a unified domain model.
   - **Transformer**: Converts the domain model into a structured DTO expected by a `Card`.

### Example Interface Implementation

```typescript
import { Provider } from '@gitprofilex/core';

export class CustomProvider implements Provider {
  async fetchData(username: string): Promise<any> {
    // 1. Validate inputs
    // 2. Execute network request using fetch or an SDK
    // 3. Return a standardized Domain Object
  }
}
```

## Registering the Plugin

Inject your new plugin into an Application UseCase via `tsyringe`:

```typescript
import { inject, injectable } from 'tsyringe';
import { CustomAggregator } from '@gitprofilex/plugin-custom';

@injectable()
export class CustomUseCase {
  constructor(@inject(CustomAggregator) private aggregator: CustomAggregator) {}
  
  async execute(username: string) {
    return this.aggregator.aggregateStats(username);
  }
}
```
