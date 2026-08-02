import { injectable } from 'tsyringe';
import { Card } from '@gitprofilex/core';
import { StatsCardData } from '../dto/StatsCardData';

// Placeholder Card Implementations since we shouldn't implement visual UI yet
class StatsCardPlaceholder implements Card {
  constructor(private data: StatsCardData) {}
  render(): string { return '<svg><!-- Stats Card --></svg>'; }
}

@injectable()
export class GithubCardFactory {
  createStatsCard(data: StatsCardData): Card {
    return new StatsCardPlaceholder(data);
  }
}
