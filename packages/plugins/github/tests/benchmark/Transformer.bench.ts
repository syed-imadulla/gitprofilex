import { bench, describe } from 'vitest';
import { GithubTransformer } from '../../src/transformer/GithubTransformer';

describe('Transformer Performance', () => {
  const transformer = new GithubTransformer();
  const mockStats = {
    user: { login: 'testuser', name: 'Test User' },
    totalStars: 100,
    totalForks: 50,
    totalCommits: 500,
    totalIssues: 20,
    totalPrs: 30,
    contributedTo: 5
  };

  bench('transformToStatsCard', () => {
    transformer.transformToStatsCard(mockStats);
  });
});
