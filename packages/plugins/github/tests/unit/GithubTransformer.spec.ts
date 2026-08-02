import 'reflect-metadata';
import { describe, it, expect } from 'vitest';
import { GithubTransformer } from '../../src/transformer/GithubTransformer';
import { AggregatedStats } from '../../src/aggregator/GithubAggregator';

describe('GithubTransformer', () => {
  it('should transform aggregated stats to StatsCardData', () => {
    const transformer = new GithubTransformer();
    const mockStats: AggregatedStats = {
      user: { login: 'testuser', name: 'Test User' },
      totalStars: 100,
      totalForks: 50,
      totalCommits: 500,
      totalIssues: 20,
      totalPrs: 30,
      contributedTo: 5
    };
    
    const result = transformer.transformToStatsCard(mockStats);
    
    expect(result.name).toBe('Test User');
    expect(result.totalStars).toBe(100);
    expect(result.rank).toBe('A+');
    expect(result.totalPrs).toBe(30);
  });
});
